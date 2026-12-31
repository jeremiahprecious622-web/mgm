import { auth, db } from "./firebase.js";

import {
createUserWithEmailAndPassword,
updateProfile,
sendEmailVerification,
signOut
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import {
doc,
setDoc,
serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

// ======================================
// 1. LOAD ACADEMIC INFORMATION
// ======================================

const savedData = JSON.parse(
localStorage.getItem("mgmStudentData") || "null"
);

const form = document.getElementById("registrationForm");

if (!savedData) {
alert("Your academic information was not found. Please begin again.");
window.location.href = "onboarding.html";
} else {

document.getElementById("fullName").value =
    savedData.fullName || "";

document.getElementById("programme").value =
    savedData.programme || "";

document.getElementById("university").value =
    savedData.university || "";

document.getElementById("course").value =
    savedData.course || "";

document.getElementById("targetScore").value =
    savedData.targetScore || "";

const programme = String(savedData.programme || "").toLowerCase();

if (
    programme.includes("after-school") ||
    programme.includes("after school")
) {
    document.getElementById("targetScoreGroup").style.display = "none";
}

}

// ======================================
// 2. EDIT ACADEMIC INFORMATION
// ======================================

window.editAcademicInformation = function () {
window.location.href = "onboarding.html";
};

// ======================================
// 3. PASSWORD VISIBILITY
// ======================================

document.querySelectorAll("[data-target]").forEach(button => {

button.addEventListener("click", function () {

    const input = document.getElementById(this.dataset.target);

    if (!input) return;

    input.type =
        input.type === "password" ? "text" : "password";

    this.textContent =
        input.type === "password" ? "SHOW" : "HIDE";

});

});

// ======================================
// 4. PASSWORD STRENGTH
// ======================================

const passwordInput = document.getElementById("password");

const strengthBar = document.getElementById("strengthBar");

const passwordMessage = document.getElementById("passwordMessage");

if (passwordInput) {

passwordInput.addEventListener("input", function () {

    const password = this.value;

    let strength = 0;

    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    if (strengthBar) {
        strengthBar.style.width = (strength * 20) + "%";
    }

    if (passwordMessage) {

        const messages = [
            "Enter a password",
            "Very weak",
            "Weak",
            "Fair",
            "Good",
            "Strong password"
        ];

        passwordMessage.textContent = messages[strength];
    }

});

}

// ======================================
// 5. PASSWORD MATCHING
// ======================================

const confirmPasswordInput =
document.getElementById("confirmPassword");

const passwordMatch =
document.getElementById("passwordMatch");

if (confirmPasswordInput) {

confirmPasswordInput.addEventListener("input", function () {

    if (!passwordMatch) return;

    passwordMatch.textContent =
        this.value === passwordInput.value
            ? "Passwords match"
            : "Passwords do not match";

});

}

// ======================================
// 6. STUDENT REGISTRATION
// ======================================

if (form) {

form.addEventListener("submit", async function (event) {

    event.preventDefault();

    const button = document.getElementById("registerButton");

    const email = document.getElementById("email")
        .value.trim().toLowerCase();

    const phone = document.getElementById("phone")
        .value.trim();

    const password = passwordInput.value;

    const confirmPassword =
        confirmPasswordInput.value;

    const terms = document.getElementById("terms").checked;


    // VALIDATION

    if (!savedData) {
        alert("Your academic information is missing.");
        return;
    }

    if (!email || !phone || !password || !confirmPassword) {
        alert("Please complete all required fields.");
        return;
    }

    if (password.length < 8) {
        alert("Your password must contain at least 8 characters.");
        return;
    }

    if (password !== confirmPassword) {
        alert("Your passwords do not match.");
        return;
    }

    if (!terms) {
        alert("Please accept the registration terms.");
        return;
    }


    button.disabled = true;
    button.textContent = "CREATING YOUR ACCOUNT...";


    try {

        // CREATE FIREBASE ACCOUNT

        const credential = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        const user = credential.user;


        // UPDATE STUDENT PROFILE

        await updateProfile(user, {
            displayName: savedData.fullName
        });


        // SAVE STUDENT RECORD

        await setDoc(doc(db, "students", user.uid), {

            uid: user.uid,

            fullName: savedData.fullName,

            programme: savedData.programme || "",

            targetScore: savedData.targetScore || "",

            university: savedData.university || "",

            course: savedData.course || "",

            email: email,

            phone: phone,

            emailVerified: false,

            accountStatus: "pending_verification",

            admissionStatus: "pending",

            createdAt: serverTimestamp()

        });


        // ======================================
        // EMAIL VERIFICATION REDIRECT
        // ======================================

        const verificationSettings = {

            url: window.location.origin + "/email-verified.html",

            handleCodeInApp: false

        };


        await sendEmailVerification(
            user,
            verificationSettings
        );


        // CLEAR TEMPORARY DATA

        localStorage.removeItem("mgmStudentData");


        // SIGN OUT STUDENT

        await signOut(auth);


        // SUCCESS MESSAGE

        alert(
            "Congratulations! Your MGM account has been created successfully. Please check your email inbox or spam folder and click the verification link."
        );


        // RETURN TO LOGIN

        window.location.href = "login.html";


    } catch (error) {

        console.error("MGM REGISTRATION ERROR:", error);

        let message = "Registration failed. Please try again.";

        switch (error.code) {

            case "auth/email-already-in-use":
                message = "This email address already has an MGM account.";
                break;

            case "auth/invalid-email":
                message = "Please enter a valid email address.";
                break;

            case "auth/weak-password":
                message = "Please choose a stronger password.";
                break;

            case "auth/network-request-failed":
                message = "Network error. Check your internet connection.";
                break;

            case "permission-denied":
            case "firestore/permission-denied":
                message = "MGM could not save your student information. Please contact support.";
                break;

            case "auth/unauthorized-continue-uri":
                message = "The MGM verification redirect domain is not authorised in Firebase.";
                break;

            default:
                message = error.message || message;

        }

        alert(message);

    } finally {

        button.disabled = false;

        button.textContent = "CREATE MY ACCOUNT";

    }

});

}