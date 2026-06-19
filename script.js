const passwordInput = document.getElementById("password");

const strengthFill = document.getElementById("strength-fill");
const strengthText = document.getElementById("strength-text");
const scoreText = document.getElementById("score");

const upper = document.getElementById("upper");
const lower = document.getElementById("lower");
const number = document.getElementById("number");
const special = document.getElementById("special");
const length = document.getElementById("length");

//password strength checker logic
passwordInput.addEventListener("input", () => {

    const password = passwordInput.value;

    let score = 0;

    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[^A-Za-z0-9]/.test(password);
    const hasLength = password.length >= 8;

    if(hasUpper) score += 20;
    if(hasLower) score += 20;
    if(hasNumber) score += 20;
    if(hasSpecial) score += 20;
    if(hasLength) score += 20;

    scoreText.textContent = score;

    upper.textContent =
        hasUpper ? "✅ Uppercase Letter" : "❌ Uppercase Letter";

    lower.textContent =
        hasLower ? "✅ Lowercase Letter" : "❌ Lowercase Letter";

    number.textContent =
        hasNumber ? "✅ Number" : "❌ Number";

    special.textContent =
        hasSpecial ? "✅ Special Character" : "❌ Special Character";

    length.textContent =
        hasLength ? "✅ Minimum 8 Characters" : "❌ Minimum 8 Characters";

    if(score <= 40){
        strengthText.textContent = "Strength: Weak";
        strengthFill.style.width = "33%";
        strengthFill.style.background = "red";
    }
    else if(score <= 80){
        strengthText.textContent = "Strength: Medium";
        strengthFill.style.width = "66%";
        strengthFill.style.background = "orange";
    }
    else{
        strengthText.textContent = "Strength: Strong";
        strengthFill.style.width = "100%";
        strengthFill.style.background = "limegreen";
    }

});
//password visibility toggle logic
const togglePassword =
    document.getElementById("toggle-password");

togglePassword.addEventListener("click", () => {

    if(passwordInput.type === "password"){

        passwordInput.type = "text";
        togglePassword.textContent = "🙈";

    } else {

        passwordInput.type = "password";
        togglePassword.textContent = "👁️";

    }

});
//password generator logic
const generateBtn = document.getElementById("generate-btn");
const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercase = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const specials = "!@#$%^&*";

const allChars =
    uppercase + lowercase + numbers + specials;

generateBtn.addEventListener("click", () => {

    let password = "";

    // Guaranteed characters
    password += uppercase[Math.floor(Math.random() * uppercase.length)];
    password += lowercase[Math.floor(Math.random() * lowercase.length)];
    password += numbers[Math.floor(Math.random() * numbers.length)];
    password += specials[Math.floor(Math.random() * specials.length)];

    // Remaining 8 characters
    for(let i = 0; i < 8; i++){
        password += allChars[
            Math.floor(Math.random() * allChars.length)
        ];
    }

    // Shuffle password
    password = password
        .split("")
        .sort(() => Math.random() - 0.5)
        .join("");

    passwordInput.value = password;

    passwordInput.dispatchEvent(
        new Event("input")
    );

});
