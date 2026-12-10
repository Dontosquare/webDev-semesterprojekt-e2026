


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