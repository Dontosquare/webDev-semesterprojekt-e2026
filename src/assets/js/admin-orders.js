const wizard = document.getElementById("adminOrderWizard");
const form = document.getElementById("adminOrderForm");
const title = document.getElementById("adminOrderWizardTitle");
const stepLabel = document.getElementById("adminOrderWizardStepLabel");
const errorMessage = document.getElementById("adminOrderWizardError");
const backButton = wizard.querySelector(".adminCrudWizardBack");
const nextButton = wizard.querySelector(".adminCrudWizardNext");
const submitButton = wizard.querySelector(".adminCrudWizardSubmit");
const steps = [...wizard.querySelectorAll("[data-order-step]")];
const progress = [...wizard.querySelectorAll("[data-order-progress]")];
let editingOrderId = null;
let currentStep = 1;

const localDateTimeValue = date => {
    const pad = value => String(value).padStart(2, "0");
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}` +
        `T${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

const setFieldValue = (name, value) => {
    const field = form.elements.namedItem(name);
    if (field) {
        field.value = value ?? "";
    }
};

const showStep = step => {
    currentStep = step;
    steps.forEach(element => {
        element.hidden = Number(element.dataset.orderStep) !== step;
    });
    progress.forEach(element => {
        element.classList.toggle("isActive", Number(element.dataset.orderProgress) <= step);
    });
    stepLabel.textContent = `Trin ${step} af 2`;
    backButton.hidden = step === 1;
    nextButton.hidden = step === 2;
    submitButton.hidden = step !== 2;
    errorMessage.hidden = true;
};

const openWizard = () => {
    editingOrderId = null;
    form.reset();
    title.textContent = "Opret ordre";
    setFieldValue("timeOfPurchase", localDateTimeValue(new Date()));
    const pendingOption = [...form.elements.statusId.options]
        .find(option => option.textContent.trim().toLowerCase() === "pending");
    if (pendingOption) {
        form.elements.statusId.value = pendingOption.value;
    }
    showStep(1);
    wizard.hidden = false;
    document.body.classList.add("adminCrudWizardOpen");
    document.getElementById("adminOrderCustomer").focus();
};

const closeWizard = () => {
    wizard.hidden = true;
    document.body.classList.remove("adminCrudWizardOpen");
};

const validateCurrentStep = () => {
    const fields = steps[currentStep - 1].querySelectorAll("input, select, textarea");
    const invalidField = [...fields].find(field => !field.checkValidity());
    if (invalidField) {
        invalidField.reportValidity();
        return false;
    }
    return true;
};

const openEditWizard = async orderId => {
    try {
        const response = await fetch(`/admin/orders/${orderId}`);
        const order = await response.json().catch(() => ({}));
        if (!response.ok) {
            throw new Error(order.error || "Ordren kunne ikke hentes.");
        }

        editingOrderId = orderId;
        form.reset();
        title.textContent = "Rediger ordre";
        setFieldValue("userId", order.userId);
        setFieldValue("statusId", order.statusId);
        setFieldValue("timeOfPurchase", order.timeOfPurchase);
        setFieldValue("invoiceNumber", order.invoiceNumber);
        showStep(1);
        wizard.hidden = false;
        document.body.classList.add("adminCrudWizardOpen");
        document.getElementById("adminOrderCustomer").focus();
    } catch (error) {
        window.alert(error.message);
    }
};

const submitOrder = async event => {
    event.preventDefault();
    if (!validateCurrentStep()) {
        return;
    }

    const body = Object.fromEntries(new FormData(form).entries());
    submitButton.disabled = true;
    submitButton.textContent = "Gemmer...";
    errorMessage.hidden = true;

    try {
        const response = await fetch(
            editingOrderId ? `/admin/orders/${editingOrderId}` : "/admin/orders",
            {
                method: editingOrderId ? "PUT" : "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body)
            }
        );
        const result = await response.json().catch(() => ({}));
        if (!response.ok) {
            throw new Error(result.error || "Ordren kunne ikke gemmes.");
        }
        window.location.reload();
    } catch (error) {
        errorMessage.textContent = error.message;
        errorMessage.hidden = false;
        submitButton.disabled = false;
        submitButton.textContent = "Gem ordre";
    }
};

document.getElementById("openCreateOrder").addEventListener("click", openWizard);
backButton.addEventListener("click", () => showStep(currentStep - 1));
nextButton.addEventListener("click", () => {
    if (validateCurrentStep()) {
        showStep(currentStep + 1);
    }
});
wizard.querySelector(".adminCrudWizardClose").addEventListener("click", closeWizard);
form.addEventListener("submit", submitOrder);

document.querySelector(".adminOrdersTable").addEventListener("click", async event => {
    const editButton = event.target.closest(".adminOrdersEdit");
    const deleteButton = event.target.closest(".adminOrdersDelete");

    if (editButton) {
        await openEditWizard(editButton.dataset.orderId);
    }

    if (deleteButton && window.confirm("Slet ordren? Lagerbeholdningen ændres ikke.")) {
        deleteButton.disabled = true;
        try {
            const response = await fetch(`/admin/orders/${deleteButton.dataset.orderId}`, {
                method: "DELETE"
            });
            const result = await response.json().catch(() => ({}));
            if (!response.ok) {
                throw new Error(result.error || "Ordren kunne ikke slettes.");
            }
            window.location.reload();
        } catch (error) {
            window.alert(error.message);
            deleteButton.disabled = false;
        }
    }
});

document.querySelectorAll(".orderStatus").forEach(select => {
    select.dataset.savedStatus = select.value;
    select.addEventListener("change", async () => {
        const previousStatus = select.dataset.savedStatus;
        select.disabled = true;

        try {
            const response = await fetch(`/orders/update/${select.dataset.orderId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ statusId: Number(select.value) })
            });
            if (!response.ok) {
                throw new Error("Status kunne ikke gemmes.");
            }
            select.dataset.savedStatus = select.value;
        } catch (error) {
            select.value = previousStatus;
            window.alert(error.message);
        } finally {
            select.disabled = false;
        }
    });
});
