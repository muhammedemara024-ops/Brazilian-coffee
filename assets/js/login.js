const regName = document.querySelector("#name-register");
const regEmail = document.querySelector("#email-register");
const regPassword = document.querySelector("#password-register");
const regBtn = document.querySelector("#register-btn");
const validationMsg = document.querySelector("#validation-msg");

const loginBtn = document.querySelector("#login-btn");
const loginPassword = document.querySelector("#password-login");
const loginEmail = document.querySelector("#email-login");
const errorMsg = document.querySelector("#error-msg");

const loginForm = document.querySelector("#login-form");
const registerForm = document.querySelector("#register-form");

const loginLink = document.querySelector("#login-tab");
const registerLink = document.querySelector("#register-tab");

// ================= SWITCH FORMS =================

registerLink.addEventListener("click", function () {

    loginForm.classList.remove("opacity-100","pointer-events-auto")
    loginForm.classList.add("opacity-0","pointer-events-none")

    registerForm.classList.remove("opacity-0","pointer-events-none")
    registerForm.classList.add("opacity-100","pointer-events-auto")

    registerLink.classList.add("border-b-2","border-indigo-500")
    loginLink.classList.remove("border-b-2","border-indigo-500")

    regEmail.value = ""
    regName.value = ""
    regPassword.value =""

    validationMsg.classList.add("hidden")
})

loginLink.addEventListener("click", function () {

    registerForm.classList.remove("opacity-100","pointer-events-auto")
    registerForm.classList.add("opacity-0","pointer-events-none")

    loginForm.classList.remove("opacity-0","pointer-events-none")
    loginForm.classList.add("opacity-100","pointer-events-auto")

    loginLink.classList.add("border-b-2","border-indigo-500")
    registerLink.classList.remove("border-b-2","border-indigo-500")

    loginPassword.value = ""
    loginEmail.value = ""

    errorMsg.classList.add("hidden")
})


// ================= Validation =================

function showError(msg) {
    validationMsg.classList.remove("hidden");
    validationMsg.textContent = msg;
}

function hideError() {
    validationMsg.classList.add("hidden");
}

function validateEmail() {
    regEmail.value = regEmail.value.trim();
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!pattern.test(regEmail.value)) {
        showError("Please enter a valid email address");
        return false;
    }
    hideError();
    return true;
}

function validateName() {
    regName.value = regName.value.trim();
    const pattern = /^[A-Za-z\s]+$/;

    if (!regName.value) {
        showError("Name is required");
        return false;
    }
    if (!pattern.test(regName.value)) {
        showError("Name should contain letters only");
        return false;
    }
    hideError();
    return true;
}

function validatePassword() {
    regPassword.value = regPassword.value.trim();
    const pattern = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/;

    if (!pattern.test(regPassword.value)) {
        showError("Password must contain letters, numbers and be at least 6 characters");
        return false;
    }
    hideError();
    return true;
}

// ================= Register =================

regBtn.addEventListener("click", function (e) {
    e.preventDefault();

    if (!validateEmail() || !validateName() || !validatePassword()) return;

    const result = AuthService.register(regName.value, regEmail.value, regPassword.value);

    if (!result.success) {
        showError(result.message);
        return;
    }

    const savedEmail = result.email;

    regName.value = "";
    regEmail.value = "";
    regPassword.value = "";

    if (typeof showToast === "function") {
      showToast("Registration Successful! Please login with your credentials.", "success");
    }

    loginLink.click();
    loginEmail.value = savedEmail;
});


// ================= Login =================

loginBtn.addEventListener("click",function(e){
    e.preventDefault();

    const result = AuthService.login(loginEmail.value, loginPassword.value);

    if (!result.success) {
        errorMsg.classList.remove("hidden");
        errorMsg.textContent = result.message;
        return;
    }

    errorMsg.classList.add("hidden");
    window.location.href = "./index.html";
});
