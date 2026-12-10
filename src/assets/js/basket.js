
const updateHeaderTotal = () => {
    const basket = JSON.parse(localStorage.getItem("basket")) || []
    let total = 0

    for (const item of basket) {
        total += item.price * item.quantity
    }

    const text = total.toLocaleString("da-DK", { minimumFractionDigits: 2 }) + " kr."
    document.querySelector("#header-basket-total").textContent = total > 0 ? text : ""
}

const addToBasket = (product) => {
    const basket = JSON.parse(localStorage.getItem("basket")) || []

    const existingItem = basket.find(item => item.productId === product.productId)
    if (existingItem) {
        existingItem.quantity += 1
    } else {
        basket.push({ ...product, quantity: 1 })
    }

    localStorage.setItem("basket", JSON.stringify(basket))
    updateHeaderTotal()
}

document.querySelectorAll(".add-to-basket").forEach((button) => {
    button.addEventListener("click", () => {
        addToBasket({
            productId: Number(button.dataset.id),
            name: button.dataset.name,
            price: Number(button.dataset.price),
            image: button.dataset.image
        })
    })
})

updateHeaderTotal()

const removeFromBasket = (productId) => {
    const basket = JSON.parse(localStorage.getItem("basket")) || []
    const remaining = basket.filter((item) => item.productId !== productId)

    localStorage.setItem("basket", JSON.stringify(remaining))
    updateHeaderTotal()
    renderBasket()
}

const changeQuantity = (productId, change) => {
    const basket = JSON.parse(localStorage.getItem("basket")) || []
    const item = basket.find((item) => item.productId === productId)
    if (!item || item.quantity + change < 1) return

    item.quantity += change
    localStorage.setItem("basket", JSON.stringify(basket))
    updateHeaderTotal()
    renderBasket()
}

const renderBasket = () => {
    const container = document.querySelector("#basket-items")
    if (!container) return   // we're not on the basket page

    const template = document.querySelector("#basket-item-template")
    const basket = JSON.parse(localStorage.getItem("basket")) || []
    let total = 0

    container.innerHTML = ""

    for (const item of basket) {
        const element = template.content.cloneNode(true)

        element.querySelector("img").src = item.image
        element.querySelector("h3").textContent = item.name
        element.querySelector(".quantity-value").textContent = item.quantity
        element.querySelector(".quantity-minus").disabled = item.quantity === 1
        element.querySelector(".quantity-minus").addEventListener("click", () => changeQuantity(item.productId, -1))
        element.querySelector(".quantity-plus").addEventListener("click", () => changeQuantity(item.productId, 1))
        element.querySelector("h1").textContent = (item.price * item.quantity).toFixed(2) + " kr."
        total += item.price * item.quantity

        element.querySelector(".remove-item-button").addEventListener("click", () => removeFromBasket(item.productId))

        container.appendChild(element)
    }

    document.querySelector("#basket-total").textContent = total.toFixed(2) + " kr."
}

renderBasket()