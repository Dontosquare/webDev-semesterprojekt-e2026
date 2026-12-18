const wizard = document.getElementById("adminUserWizard");
const form = document.getElementById("adminUserForm");
const title = document.getElementById("adminUserWizardTitle");
const stepLabel = document.getElementById("adminUserWizardStepLabel");
const errorMessage = document.getElementById("adminUserWizardError");
const passwordField = document.getElementById("adminUserPassword");
const passwordHint = document.getElementById("adminUserPasswordHint");
const backButton = wizard.querySelector(".adminCrudWizardBack");
const nextButton = wizard.querySelector(".adminCrudWizardNext");
const submitButton = wizard.querySelector(".adminCrudWizardSubmit");
let editingUserId = null;
let currentStep = 1;

const steps = [...wizard.querySelectorAll("[data-user-step]")];
const progress = [...wizard.querySelectorAll("[data-user-progress]")];

const showStep = (step) => {
    currentStep = step;
    steps.forEach(element => {
        element.hidden = Number(element.dataset.userStep) !== step;
    });
    progress.forEach(element => {
        element.classList.toggle("isActive", Number(element.dataset.userProgress) <= step);
    });
    stepLabel.textContent = `Trin ${step} af 2`;
    backButton.hidden = step === 1;
    nextButton.hidden = step === 2;
    submitButton.hidden = step !== 2;
    errorMessage.hidden = true;
};

const openWizard = () => {
    editingUserId = null;
    form.reset();
    title.textContent = "Opret bruger";
    passwordField.required = true;
    passwordHint.textContent = "Mindst 8 tegn. Nye brugere oprettes med rollen User.";
    showStep(1);
    wizard.hidden = false;
    document.body.classList.add("adminCrudWizardOpen");
    document.getElementById("adminUserFirstName").focus();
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

const setFieldValue = (name, value) => {
    const field = form.elements.namedItem(name);
    if (field) {
        field.value = value ?? "";
    }
};

const openEditWizard = async (userId) => {
    try {
        const response = await fetch(`/admin/users/${userId}`);
        const user = await response.json().catch(() => ({}));
        if (!response.ok) {
            throw new Error(user.error || "Brugeren kunne ikke hentes.");
        }

        editingUserId = userId;
        form.reset();
        title.textContent = "Rediger bruger";
        passwordField.required = false;
        passwordHint.textContent = "Lad feltet stå tomt for at beholde den nuværende adgangskode.";
        ["firstName", "lastName", "email", "phone", "address", "postalCode"].forEach(name => {
            setFieldValue(name, user[name]);
        });
        showStep(1);
        wizard.hidden = false;
        document.body.classList.add("adminCrudWizardOpen");
        document.getElementById("adminUserFirstName").focus();
    } catch (error) {
        window.alert(error.message);
    }
};

const submitUser = async (event) => {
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
            editingUserId ? `/admin/users/${editingUserId}` : "/admin/users",
            {
                method: editingUserId ? "PUT" : "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body)
            }
        );
        const result = await response.json().catch(() => ({}));
        if (!response.ok) {
            throw new Error(result.error || "Brugeren kunne ikke gemmes.");
        }
        window.location.reload();
    } catch (error) {
        errorMessage.textContent = error.message;
        errorMessage.hidden = false;
        submitButton.disabled = false;
        submitButton.textContent = "Gem bruger";
    }
};

document.getElementById("openCreateUser").addEventListener("click", openWizard);
backButton.addEventListener("click", () => showStep(currentStep - 1));
nextButton.addEventListener("click", () => {
    if (validateCurrentStep()) {
        showStep(currentStep + 1);
    }
});
wizard.querySelector(".adminCrudWizardClose").addEventListener("click", closeWizard);
form.addEventListener("submit", submitUser);

document.querySelector(".adminUsersTable").addEventListener("click", async event => {
    const editButton = event.target.closest(".adminUsersEdit");
    const deleteButton = event.target.closest(".adminUsersDelete");

    if (editButton) {
        await openEditWizard(editButton.dataset.userId);
    }

    if (deleteButton && window.confirm("Vil du slette denne bruger? Brugere med ordrer kan ikke slettes.")) {
        deleteButton.disabled = true;
        try {
            const response = await fetch(`/admin/users/${deleteButton.dataset.userId}`, {
                method: "DELETE"
            });
            const result = await response.json().catch(() => ({}));
            if (!response.ok) {
                throw new Error(result.error || "Brugeren kunne ikke slettes.");
            }
            window.location.reload();
        } catch (error) {
            window.alert(error.message);
            deleteButton.disabled = false;
        }
    }
});
