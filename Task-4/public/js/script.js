const form = document.getElementById("registrationForm");

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const mobile = document.getElementById("mobile");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const course = document.getElementById("course");

const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");
const message = document.getElementById("message");

// Show validation error
function showError(id, text) {
    document.getElementById(id).textContent = text;
}

// Clear all errors
function clearErrors() {
    document.querySelectorAll(".error").forEach(error => {
        error.textContent = "";
    });

    message.textContent = "";
    message.className = "";
}

// Password strength checker
function checkPasswordStrength(value) {
    let score = 0;

    if (value.length >= 8) score++;
    if (/[A-Z]/.test(value)) score++;
    if (/[a-z]/.test(value)) score++;
    if (/[0-9]/.test(value)) score++;
    if (/[^A-Za-z0-9]/.test(value)) score++;

    const levels = [
        { width: "0%", text: "", color: "#dc3545" },
        { width: "20%", text: "Very Weak", color: "#dc3545" },
        { width: "40%", text: "Weak", color: "#fd7e14" },
        { width: "60%", text: "Medium", color: "#ffc107" },
        { width: "80%", text: "Strong", color: "#20c997" },
        { width: "100%", text: "Very Strong", color: "#198754" }
    ];

    const level = levels[score];

    strengthBar.style.width = level.width;
    strengthBar.style.backgroundColor = level.color;
    strengthText.textContent = level.text;
    strengthText.style.color = level.color;

    return score;
}

// Live password strength
password.addEventListener("input", () => {
    checkPasswordStrength(password.value);
});

// Dynamic skill fields
const skillsContainer = document.getElementById("skillsContainer");
const addSkillBtn = document.getElementById("addSkillBtn");

addSkillBtn.addEventListener("click", () => {
    const skillGroup = document.createElement("div");
    skillGroup.className = "skill-group";

    const input = document.createElement("input");
    input.type = "text";
    input.className = "skill-input";
    input.placeholder = "Enter another skill";

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.textContent = "Remove";
    removeBtn.className = "remove-skill";

    removeBtn.addEventListener("click", () => {
        skillGroup.remove();
    });

    skillGroup.appendChild(input);
    skillGroup.appendChild(removeBtn);
    skillsContainer.appendChild(skillGroup);
});

// Form validation
form.addEventListener("submit", (event) => {
    event.preventDefault();

    clearErrors();

    let isValid = true;

    const namePattern = /^[A-Za-z ]{3,}$/;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const mobilePattern = /^[6-9]\d{9}$/;

    if (!namePattern.test(fullName.value.trim())) {
        showError("nameError", "Enter a valid name (minimum 3 letters).");
        isValid = false;
    }

    if (!emailPattern.test(email.value.trim())) {
        showError("emailError", "Enter a valid email address.");
        isValid = false;
    }

    if (!mobilePattern.test(mobile.value.trim())) {
        showError("mobileError", "Enter a valid 10-digit mobile number.");
        isValid = false;
    }

    if (checkPasswordStrength(password.value) < 4) {
        showError(
            "passwordError",
            "Password must be strong: 8+ characters with uppercase, lowercase, number and special character."
        );
        isValid = false;
    }

    if (confirmPassword.value !== password.value || !confirmPassword.value) {
        showError("confirmError", "Passwords do not match.");
        isValid = false;
    }

    if (!course.value) {
        showError("courseError", "Please select a course.");
        isValid = false;
    }

    if (!isValid) {
        message.textContent = "Please correct the errors above.";
        message.className = "error-message";
        return;
    }

    const selectedSkills = [
        ...document.querySelectorAll(".skill-input")
    ]
        .map(input => input.value.trim())
        .filter(skill => skill !== "");

    message.textContent =
        `Registration successful! Welcome, ${fullName.value.trim()}.`;
    message.className = "success-message";

    console.log({
        name: fullName.value.trim(),
        email: email.value.trim(),
        mobile: mobile.value.trim(),
        course: course.value,
        skills: selectedSkills
    });

    form.reset();
    strengthBar.style.width = "0%";
    strengthText.textContent = "";
});

// Client-side routing
const pages = document.querySelectorAll(".page");
const navLinks = document.querySelectorAll(".nav-link");

function showPage() {
    const pageId = window.location.hash.slice(1) || "home";

    pages.forEach(page => {
        page.hidden = page.id !== pageId;
    });

    navLinks.forEach(link => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${pageId}`
        );
    });
}

window.addEventListener("hashchange", showPage);
showPage();