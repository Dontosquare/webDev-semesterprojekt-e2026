const wizard = document.getElementById("adminProductWizard");
const form = document.getElementById("adminProductForm");
const title = document.getElementById("adminProductWizardTitle");
const stepLabel = document.getElementById("adminProductWizardStepLabel");
const errorMessage = document.getElementById("adminProductWizardError");
const backButton = document.querySelector(".adminProductWizardBack");
const nextButton = document.querySelector(".adminProductWizardNext");
const submitButton = document.querySelector(".adminProductWizardSubmit");
const closeButton = document.querySelector(".adminProductWizardClose");
const preview = document.getElementById("adminProductPreview");
const previewTitle = document.getElementById("adminProductPreviewTitle");
const previewImages = document.getElementById("adminProductPreviewImages");
const previewCloseButton = document.querySelector(".adminProductPreviewClose");

let currentStep = 1;
let editingProductId = null;

const steps = [...document.querySelectorAll("[data-wizard-step]")];
const progress = [...document.querySelectorAll("[data-wizard-progress]")];

const showStep = (step) => {
    currentStep = step;
    steps.forEach(element => {
        element.hidden = Number(element.dataset.wizardStep) !== step;
    });
    progress.forEach(element => {
        element.classList.toggle("isActive", Number(element.dataset.wizardProgress) <= step);
    });

    stepLabel.textContent = `Trin ${step} af 3`;
    backButton.hidden = step === 1;
    nextButton.hidden = step === 3;
    submitButton.hidden = step !== 3;
    errorMessage.hidden = true;
};

const openWizard = () => {
    editingProductId = null;
    form.reset();
    title.textContent = "Opret produkt";
    document.getElementById("productQuantity").value = "0";
    showStep(1);
    wizard.hidden = false;
    document.body.classList.add("adminProductWizardOpen");
    document.getElementById("productName").focus();
};

const closeWizard = () => {
    wizard.hidden = true;
    document.body.classList.remove("adminProductWizardOpen");
};

const closePreview = () => {
    preview.hidden = true;
    document.body.classList.remove("adminProductPreviewOpen");
};

const openPreview = async (productId) => {
    try {
        const response = await fetch(`/admin/products/${productId}`);
        if (!response.ok) {
            throw new Error("Produktbillederne kunne ikke hentes.");
        }

        const product = await response.json();
        previewTitle.textContent = product.name;
        previewImages.replaceChildren();

        if (!product.images?.length) {
            const emptyMessage = document.createElement("p");
            emptyMessage.className = "adminProductPreviewEmpty";
            emptyMessage.textContent = "Dette produkt har ingen billeder.";
            previewImages.append(emptyMessage);
        } else {
            product.images.forEach(image => {
                const imageElement = document.createElement("img");
                imageElement.src = image.imagePath;
                imageElement.alt = product.name;
                previewImages.append(imageElement);
            });
        }

        preview.hidden = false;
        document.body.classList.add("adminProductPreviewOpen");
    } catch (error) {
        window.alert(error.message);
    }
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

const setFieldValue = (name, value) => {
    const field = form.elements.namedItem(name);
    if (field) {
        field.value = value ?? "";
    }
};

const openEditWizard = async (productId) => {
    try {
        const response = await fetch(`/admin/products/${productId}`);
        if (!response.ok) {
            throw new Error("Produktet kunne ikke hentes.");
        }

        const product = await response.json();
        editingProductId = productId;
        form.reset();
        title.textContent = "Rediger produkt";
        setFieldValue("name", product.name);
        setFieldValue("sku", product.sku);
        setFieldValue("price", product.price);
        setFieldValue("description", product.description);
        setFieldValue("brandId", product.brandId);
        setFieldValue("categoryId", product.categoryId);
        setFieldValue("color", product.colorName);
        setFieldValue("conditionId", product.conditionId);
        setFieldValue("quantity", product.quantity);
        showStep(1);
        wizard.hidden = false;
        document.body.classList.add("adminProductWizardOpen");
        document.getElementById("productName").focus();
    } catch (error) {
        window.alert(error.message);
    }
};

const submitProduct = async (event) => {
    event.preventDefault();
    if (!validateCurrentStep()) {
        return;
    }

    const formData = new FormData(form);
    ["conditionId"].forEach(name => {
        if (!formData.get(name)) {
            formData.delete(name);
        }
    });

    submitButton.disabled = true;
    submitButton.textContent = "Gemmer...";
    errorMessage.hidden = true;

    try {
        const response = await fetch(
            editingProductId ? `/products/${editingProductId}` : "/products",
            {
                method: editingProductId ? "PUT" : "POST",
                body: formData
            }
        );

        if (!response.ok) {
            const result = await response.json().catch(() => ({}));
            throw new Error(result.error || "Produktet kunne ikke gemmes.");
        }

        window.location.reload();
    } catch (error) {
        errorMessage.textContent = error.message;
        errorMessage.hidden = false;
        submitButton.disabled = false;
        submitButton.textContent = "Gem produkt";
    }
};

document.getElementById("openCreateProduct").addEventListener("click", openWizard);
backButton.addEventListener("click", () => showStep(currentStep - 1));
nextButton.addEventListener("click", () => {
    if (validateCurrentStep()) {
        showStep(currentStep + 1);
    }
});
closeButton.addEventListener("click", closeWizard);
previewCloseButton.addEventListener("click", closePreview);
form.addEventListener("submit", submitProduct);

preview.addEventListener("click", event => {
    if (event.target === preview) {
        closePreview();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        if (!preview.hidden) {
            closePreview();
        }
    }
});

document.querySelector(".adminProductsTable").addEventListener("click", async event => {
    const editButton = event.target.closest(".adminProductsEdit");
    const deleteButton = event.target.closest(".adminProductsDelete");
    const previewButton = event.target.closest(".adminProductsPreview");

    if (previewButton) {
        await openPreview(previewButton.dataset.productId);
    }

    if (editButton) {
        await openEditWizard(editButton.dataset.productId);
    }

    if (deleteButton && window.confirm("Vil du slette dette produkt?")) {
        deleteButton.disabled = true;
        try {
            const response = await fetch(`/products/${deleteButton.dataset.productId}`, {
                method: "DELETE"
            });
            if (!response.ok) {
                const result = await response.json().catch(() => ({}));
                throw new Error(result.error || "Produktet kunne ikke slettes.");
            }
            window.location.reload();
        } catch (error) {
            window.alert(error.message);
            deleteButton.disabled = false;
        }
    }
});
