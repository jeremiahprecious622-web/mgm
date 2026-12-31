/* =================================
MGM LEARNING HUB
Main Application JavaScript
================================= */

// Start student onboarding
function startOnboarding() {

window.location.href = "onboarding.html";

}

// Return to MGM welcome page
function returnHome() {

window.location.href = "index.html";

}

// Check whether student onboarding information exists
function getStudentData() {

const savedData = localStorage.getItem("mgmStudentData");

if (savedData) {

    return JSON.parse(savedData);

}

return null;

}

// Clear saved onboarding information
function clearStudentData() {

localStorage.removeItem("mgmStudentData");

}
