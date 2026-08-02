/*================ JS FOR RESPONSEVE HUMBURGAR =============== */
/*============================================================ */

const hamburger = document.getElementById('hamburgerBtn');
const navLinks = document.getElementById('Menu');

//  عند الضغط على الزر تظهر/تختفي القائمة باستخدام ال تولوج
hamburger.addEventListener('click', function () {
    navLinks.classList.toggle('open');
    navLinks.style.marginTop = "0px";
    navLinks.style.marginBottom = "15px";
});

/*================ JS FOR VALIDATION FORM =============== */
/*======================================================= */

const form = document.querySelector(".Form");
const FormSubmitted = document.getElementById("FormSubmitted");
const inputs = form.querySelectorAll("input[required]");

inputs.forEach(input => {
    input.addEventListener("input", function () {
        validateInput(input);
    });
});

form.addEventListener("submit", function (event) {
    event.preventDefault();
    let isInputValid = true;

    inputs.forEach(input => {
        if (!validateInput(input)) {
            isInputValid = false;
        }
    });


    if (isInputValid) {
        FormSubmitted.classList.add("show");
        setTimeout(() => {
            FormSubmitted.classList.remove("show");
        }, 3000);
        form.reset();
    }
});


function validateEmail(email) {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
}


function validateInput(input) {

    let isInputValid = true;
    const error = input.parentElement.querySelector(".error-message");

    if (!input.checkValidity()) {
        isInputValid = false;
    }
    if (isInputValid && input.classList.contains("validateEmail")) {
        if (!validateEmail(input.value.trim())) {
            isInputValid = false;
        }
    }
    if (input.classList.contains("readtermcheckbox")) {
        if (!input.checked) {
            isInputValid = false;
        }
    }

    if (error) {
        if (!isInputValid) {
            error.style.visibility = "visible";
            input.style.borderBottom = "1px solid red";
        } else {
            error.style.visibility = "hidden";
            input.style.borderBottom = "";
        }
    }
    return isInputValid;
}

/*================ JS FOR Read-our-terms ================= */
/*======================================================== */

const readTermsButton = document.querySelector(".Read-our-terms");
const termsDialog = document.getElementById("termsDialog");
const closeTermsButton = document.getElementById("closeTerms");

readTermsButton.addEventListener("click", function () {
    termsDialog.showModal();
});

closeTermsButton.addEventListener("click", function () {
    termsDialog.close();
});

/*================ JS FOR newsletter-email =============== */
/*======================================================== */

const newsletterEmail = document.getElementById("newsletter-email");
const newsletterSubmit = document.getElementById("newsletter-submit");
const errorEmail = document.getElementById("error-message");
const EmailSubmitted = document.getElementById("EmailSubmitted");

newsletterSubmit.addEventListener('click', function () {

    if (!validateEmail(newsletterEmail.value.trim())) {
        errorEmail.style.visibility = "visible";
        newsletterEmail.style.borderBottom = "1px solid red";
    }
    else {
        newsletterEmail.style.border = "";
        errorEmail.style.visibility = "hidden";

        EmailSubmitted.classList.add("show");
        setTimeout(() => {
            EmailSubmitted.classList.remove("show");
        }, 3000);
    }
});

/*================== JS FOR Single-Page ================== */
/*======================================================== */

const companyTab = document.getElementById("companyTab");
const pageContent = document.getElementById("pageContent");
const loader = document.getElementById("loader");
const companyContent = document.getElementById("companyContent");

const companyTitle = document.getElementById("companyTitle");
const companyText = document.getElementById("companyText");

const Applogo = document.getElementById("App-logo");

companyTab.addEventListener("click", function (event) {

    event.preventDefault();

    pageContent.style.display = "none";
    loader.style.display = "flex";

    fetch("https://jsonplaceholder.typicode.com/posts/1")

        .then(response => response.json())

        .then(data => {
            loader.style.display = "none";

            companyTitle.textContent = data.title;
            companyText.textContent = data.body;

            companyContent.style.display = "block";
        })

        .catch(() => {
            loader.style.display = "none";
            companyTitle.textContent = "Failed to load content.";
        });
});


Applogo.addEventListener("click", function () {
    pageContent.style.display = "flex";
    companyContent.style.display = "none";
});