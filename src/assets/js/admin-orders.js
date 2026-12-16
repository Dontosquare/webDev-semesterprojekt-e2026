document.querySelectorAll(".orderStatus").forEach((select) => {
    select.addEventListener("change", async () => {
        const orderId = select.dataset.orderId
        const statusId = Number(select.value)
        const response = await fetch(`/orders/update/${orderId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ statusId })
        })
        if (!response.ok) {
            alert("Status kunne ikke gemmes")
        }
    })
})