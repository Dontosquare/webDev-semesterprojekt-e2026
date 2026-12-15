const { Product, Color, Brand, Category, Condition, Stock, StockMovement, Image, sequelize } = require("../models")
const { Op } = require("sequelize")
const fs = require("fs/promises")
const path = require('path')

// Funktion til at slette filer, hvis createProduct fejler
const removeFiles = (files = []) =>
    Promise.all(files.map((file) => fs.unlink(file.path).catch(() => { })))

const findOrCreateColor = async (name, transaction) => {
    const normalizedName = typeof name === "string" ? name.trim() : ""
    if (!normalizedName) {
        return null
    }

    const existingColor = await Color.findOne({
        where: sequelize.where(
            sequelize.fn("LOWER", sequelize.col("name")),
            normalizedName.toLowerCase()
        ),
        transaction
    })

    if (existingColor) {
        return existingColor
    }

    return Color.create({ name: normalizedName }, { transaction })
}

const getAllProducts = async (req, res) => {

    const page = Number(req.query.page) || 1
    const pageSize = Number(req.query.pageSize) || 12
    const where = {}

    try {

        const { count, rows } = await Product.findAndCountAll({
            where,
            include: [
                { model: Color },
                { model: Brand },
                { model: Category },
                { model: Condition },
                { model: Stock },
                { model: Image }
            ],
            order: [["createdAt", "DESC"]],
            limit: pageSize,
            offset: (page - 1) * pageSize,
        })
        const totalPages = Math.ceil(count / pageSize)

        res.render("products", {
            products: rows.map((p) => p.get({ plain: true })),
            page,
            pageSize,
            totalItems: count,
            totalPages,
            prevPage: page - 1,
            nextPage: page + 1,
            hasPrev: page > 1,
            hasNext: page < totalPages
        })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

const search = async (req, res) => {
    const search = req.query.q
    try {
        where = {}

        if (search) {
            where = { name: { [Op.substring]: search } }
        }
        const products = await Product.findAll({ where, raw: true })
        res.render("products", { products })
    }

    catch (error) {
        res.status(500).json({ error: error.message })
    }
}

const getProductById = async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id, {
            include: [
                { model: Color },
                { model: Brand },
                { model: Category },
                { model: Condition },
                { model: Stock },
                { model: Image }
            ],
        }

        )
        if (!product) {
            return res.status(404).json({ error: "Product not found" })
        }
        res.render("product", {
        product: product.get({ plain: true }),
        isConsole: product.categoryId === 1
        })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

const createProduct = async (req, res) => {
    try {
        const { name, sku, price, description, brandId, categoryId, conditionId, color } = req.body;
        const quantity = req.body.quantity === undefined ? 0 : Number(req.body.quantity)

        if (!Number.isInteger(quantity) || quantity < 0) {
            await removeFiles(req.files)
            return res.status(400).json({ error: "Quantity must be a non-negative integer" })
        }
        const product = await sequelize.transaction(async (t) => {
            const colorRecord = await findOrCreateColor(color, t)
            const newProduct = await Product.create(
                {
                    name,
                    sku,
                    price,
                    description,
                    colorId: colorRecord?.id ?? null,
                    brandId,
                    categoryId,
                    conditionId
                },
                { transaction: t }
            )

            const stock = await Stock.create(
                { quantity, productId: newProduct.id },
                { transaction: t }
            )

            if (quantity > 0) {
                await StockMovement.create(
                    { stockId: stock.id, change: quantity },
                    { transaction: t }
                )
            }

            if (req.files?.length) {
                await Image.bulkCreate(
                    req.files.map((file) => ({
                        imagePath: `/images/products/${file.filename}`,
                        productId: newProduct.id,
                    })),
                    { transaction: t }
                )
            }

            return newProduct;
        })
        res.status(201).json(product)
    } catch (error) {
        await removeFiles(req.files)
        res.status(400).json({ error: error.message })
    }
}

const updateProduct = async (req, res) => {
    try {
        const { name, sku, price, description, brandId, categoryId, conditionId, quantity, color } = req.body;

        if (quantity !== undefined) {
            const number = Number(quantity)
            if (!Number.isInteger(number) || number < 0) {
                await removeFiles(req.files)
                return res.status(400).json({ error: "Quantity must be a non-negative integer" })
            }
        }

        let oldImages = []

        const product = await sequelize.transaction(async (t) => {
            const existingProduct = await Product.findByPk(req.params.id, {
                attributes: [
                    'id',
                    'name',
                    'sku',
                    'price',
                    'description',
                    'brandId',
                    'categoryId',
                    'colorId',
                    'conditionId'
                ],
                include: [{ model: Stock }],
                transaction: t
            })
            if (!existingProduct) {
                return null
            }
            const colorRecord = await findOrCreateColor(color, t)
            const productValues = {
                name,
                sku,
                price,
                description,
                brandId,
                categoryId,
                conditionId,
                colorId: colorRecord?.id ?? null
            }
            await existingProduct.update(productValues, { transaction: t })

            if (quantity !== undefined) {
                const change = Number(quantity) - existingProduct.Stock.quantity
                if (change !== 0) {
                    await existingProduct.Stock.update(
                        { quantity: Number(quantity) },
                        { transaction: t }
                    )
                    await StockMovement.create(
                        { change, stockId: existingProduct.Stock.id },
                        { transaction: t }
                    )
                }

            }
            if (req.files?.length) {

                oldImages = await Image.findAll({
                    where: { productId: existingProduct.id },
                    transaction: t
                })
                await Image.destroy({
                    where: { productId: existingProduct.id },
                    transaction: t
                })

                await Image.bulkCreate(
                    req.files.map((file) => ({
                        imagePath: `/images/products/${file.filename}`,
                        productId: existingProduct.id,
                    })),
                    { transaction: t }
                )
            }

            return existingProduct
        })
        if (!product) {
            await removeFiles(req.files)
            return res.status(404).json({ error: "Product not found" })
        }

        await Promise.all(
            oldImages.map((image) =>
                fs.unlink(path.join(__dirname, '../assets', image.imagePath)).catch(() => { })
            )
        )

        res.json(product)
    } catch (error) {
        await removeFiles(req.files)
        res.status(400).json({ error: error.message })
    }
}

const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id, {
            attributes: ['id'],
            include: [{ model: Image }]
        })
        if (!product) {
            return res.status(404).json({ error: "Product not found" })
        }
        const images = product.Images

        await product.destroy()

        await Promise.all(
            images.map((image) =>
                fs.unlink(path.join(__dirname, '../assets', image.imagePath)).catch(() => { })
            )
        )

        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

module.exports = { getAllProducts, search, getProductById, createProduct, updateProduct, deleteProduct }