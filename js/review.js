// MGM STUDENT REVIEW PAGE

const studentData = JSON.parse(
    localStorage.getItem("mgmStudentData") || "null"
);

// Return to onboarding if no information was saved
if (!studentData) {

    alert("Your onboarding information was not found. Please begin again.");

    window.location.href = "onboarding.html";

} else {

    document.getElementById("programme").textContent =
        studentData.programme || "Not provided";

    document.getElementById("fullName").textContent =
        studentData.fullName || "Not provided";

    document.getElementById("targetScore").textContent =
        studentData.targetScore || "Not applicable";

    document.getElementById("university").textContent =
        studentData.university || "Not provided";

    document.getElementById("course").textContent =
        studentData.course || "Not provided";

    // Hide JAMB score for students who do not need it
    const programme = String(studentData.programme || "").toLowerCase();

    if (
        programme.includes("after-school") ||
        programme.includes("after school")
    ) {
        document.getElementById("scoreRow").style.display = "none";
    }

}


// Return to onboarding for corrections
function goBack() {

    window.location.href = "onboarding.html";

}


// Continue to the actual registration page
function continueToRegistration() {

    window.location.href = "registration.html";

}