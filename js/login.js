import { auth, db } from "./firebase.js";

import {
    signInWithEmailAndPassword,
    sendPasswordResetEmail,
    signOut
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import {
    doc,
    getDoc,
    updateDoc
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";


// ======================================
// MGM STUDENT LOGIN SYSTEM
// ======================================

const form = document.getElementById("loginForm");

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const button = document.getElementById("loginButton");


// ======================================
// STUDENT LOGIN
// ======================================

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;

    if (!email || !password) {
        alert("Please enter your email and password.");
        return;
    }

    button.disabled = true;
    button.textContent = "AUTHENTICATING...";

    try {

        // SIGN IN WITH FIREBASE

        const result = await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        const user = result.user;

        // REFRESH USER INFORMATION

        await user.reload();

        // CHECK EMAIL VERIFICATION

        if (!user.emailVerified) {

            await signOut(auth);

            alert(
                "Your email has not been verified yet. Please open the verification email sent by MGM and click the verification link."
            );

            return;
        }


        // FIND STUDENT RECORD

        const studentRef = doc(db, "students", user.uid);

        const studentSnapshot = await getDoc(studentRef);

        if (!studentSnapshot.exists()) {

            await signOut(auth);

            alert(
                "Your student record could not be found. Please contact MGM support."
            );

            return;
        }


        // UPDATE STUDENT STATUS

        await updateDoc(studentRef, {

            emailVerified: true,

            accountStatus: "active",

            lastLogin: new Date()

        });


        // SUCCESS

        button.textContent = "LOGIN SUCCESSFUL!";

        alert(
            "Welcome to Massive Great Minds Tutorial! Your login was successful."
        );


        // OPEN STUDENT DASHBOARD

        window.location.href = "student-dashboard.html";


    } catch (error) {

        console.error("MGM LOGIN ERROR:", error);

        let message = "Unable to log in. Please try again.";

        switch (error.code) {

            case "auth/invalid-email":
                message = "Please enter a valid email address.";
                break;

            case "auth/user-not-found":
                message = "No MGM account was found with this email.";
                break;

            case "auth/wrong-password":
                message = "Incorrect password. Please try again.";
                break;

            case "auth/invalid-credential":
                message = "Your email or password is incorrect. Please check your details.";
                break;

            case "auth/too-many-requests":
                message = "Too many login attempts. Please try again later.";
                break;

            case "auth/network-request-failed":
                message = "Network error. Please check your internet connection.";
                break;

            case "permission-denied":
            case "firestore/permission-denied":
                message = "Your account was authenticated, but MGM could not update your student record. Please contact support.";
                break;

        }

        alert(message);

    } finally {

        button.disabled = false;
        button.textContent = "SIGN IN";

    }

});


// ======================================
// FORGOT PASSWORD
// ======================================

document.getElementById("forgotPassword")
.addEventListener("click", async function(event) {

    event.preventDefault();

    const email = emailInput.value.trim().toLowerCase();

    if (!email) {

        alert("Please enter your registered email address first.");

        emailInput.focus();

        return;
    }

    try {

        await sendPasswordResetEmail(auth, email);

        alert(
            "If an MGM account exists with this email, a password reset link will be sent."
        );

    } catch (error) {

        console.error("MGM PASSWORD RESET ERROR:", error);

        alert(
            "Unable to send password reset email. Please check your email address and try again."
        );

    }

});