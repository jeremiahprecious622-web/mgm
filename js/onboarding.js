/* ==========================================
   MGM TUTORIAL
   COMPLETE STUDENT ONBOARDING SYSTEM
========================================== */

"use strict";

const MGM_STORAGE_KEY = "mgmStudentData";

const MGM_STEPS = Array.from(
    document.querySelectorAll(".step")
);

const MGM_NEXT = document.getElementById("nextBtn");
const MGM_BACK = document.getElementById("backBtn");

const MGM_UNIVERSITY_INPUT =
    document.getElementById("university");

const MGM_UNIVERSITY_BOX =
    document.getElementById("universitySuggestions");

const MGM_COURSE_INPUT =
    document.getElementById("course");

const MGM_COURSE_BOX =
    document.getElementById("courseSuggestions");

let currentStep = 0;

let selectedUniversity = "";
let selectedCourse = "";


/* ==========================================
   STUDENT INFORMATION
========================================== */

let studentData = {
    programme: "",
    fullName: "",
    targetScore: "",
    university: "",
    course: ""
};


/* ==========================================
   COURSE DIRECTORY
========================================== */

const MGM_COURSES = [

    "Accounting",
    "Actuarial Science",
    "Adult Education",
    "Agricultural Economics",
    "Agricultural Engineering",
    "Agricultural Science",
    "Agriculture",
    "Anatomy",
    "Animal Science",
    "Architecture",
    "Banking and Finance",
    "Biochemistry",
    "Biology",
    "Botany",
    "Building Technology",
    "Business Administration",
    "Business Education",
    "Chemical Engineering",
    "Chemistry",
    "Civil Engineering",
    "Computer Engineering",
    "Computer Science",
    "Criminology and Security Studies",
    "Dentistry",
    "Economics",
    "Education",
    "Electrical Engineering",
    "Electronics Engineering",
    "English and Literary Studies",
    "Estate Management",
    "Environmental Management",
    "Fisheries and Aquaculture",
    "Food Science and Technology",
    "Forestry",
    "French",
    "Geography",
    "Geology",
    "Guidance and Counselling",
    "History and International Studies",
    "Human Anatomy",
    "Human Nutrition and Dietetics",
    "Industrial Chemistry",
    "Industrial Relations",
    "Information Technology",
    "Insurance",
    "International Relations",
    "Law",
    "Library and Information Science",
    "Linguistics",
    "Marketing",
    "Mass Communication",
    "Mathematics",
    "Mechanical Engineering",
    "Medical Laboratory Science",
    "Medicine and Surgery",
    "Microbiology",
    "Midwifery",
    "Nursing Science",
    "Pharmacy",
    "Philosophy",
    "Physics",
    "Physiotherapy",
    "Political Science",
    "Psychology",
    "Public Administration",
    "Public Health",
    "Quantity Surveying",
    "Radiography",
    "Religious Studies",
    "Science Laboratory Technology",
    "Social Work",
    "Sociology",
    "Statistics",
    "Surveying and Geoinformatics",
    "Theatre Arts",
    "Urban and Regional Planning",
    "Veterinary Medicine",
    "Zoology"

];


/* ==========================================
   SEARCH NORMALISATION
========================================== */

function mgmNormalize(value) {

    return String(value || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, " ")
        .trim();

}


/* ==========================================
   SAVE STUDENT INFORMATION
========================================== */

function saveStudentData() {

    studentData.savedAt = Date.now();

    localStorage.setItem(
        MGM_STORAGE_KEY,
        JSON.stringify(studentData)
    );

}


/* ==========================================
   RESTORE STUDENT INFORMATION
========================================== */

function restoreStudentData() {

    const saved = localStorage.getItem(MGM_STORAGE_KEY);

    if (!saved) return;

    try {

        const data = JSON.parse(saved);

        const fourteenDays =
            14 * 24 * 60 * 60 * 1000;

        if (
            data.savedAt &&
            Date.now() - data.savedAt > fourteenDays
        ) {

            localStorage.removeItem(MGM_STORAGE_KEY);
            return;

        }

        studentData = {

            programme: data.programme || "",
            fullName: data.fullName || "",
            targetScore: data.targetScore || "",
            university: data.university || "",
            course: data.course || ""

        };

    } catch (error) {

        console.error("MGM restoration error:", error);

    }

}


/* ==========================================
   STEP NAVIGATION
========================================== */

function showStep(index) {

    if (index < 0 || index >= MGM_STEPS.length) {
        return;
    }

    currentStep = index;

    MGM_STEPS.forEach((step, position) => {

        step.classList.toggle(
            "active",
            position === currentStep
        );

    });

    const counter = document.querySelector(".step-counter");

    const progress = document.querySelector(".progress-fill");

    if (counter) {

        counter.textContent =
            `STEP ${currentStep + 1} OF ${MGM_STEPS.length}`;

    }

    if (progress) {

        progress.style.width =
            `${((currentStep + 1) / MGM_STEPS.length) * 100}%`;

    }

    if (MGM_BACK) {

        MGM_BACK.disabled = currentStep === 0;

    }

    if (MGM_NEXT) {

        MGM_NEXT.textContent =
            currentStep === MGM_STEPS.length - 1
                ? "REVIEW MY DETAILS"
                : "CONTINUE";

    }

    hideSuggestions();

}


function hideSuggestions() {

    if (MGM_UNIVERSITY_BOX) {

        MGM_UNIVERSITY_BOX.classList.remove("show");
        MGM_UNIVERSITY_BOX.innerHTML = "";

    }

    if (MGM_COURSE_BOX) {

        MGM_COURSE_BOX.classList.remove("show");
        MGM_COURSE_BOX.innerHTML = "";

    }

}


/* ==========================================
   HTML SAFETY
========================================== */

function mgmEscapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        const replacements = {

            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"

        };

        return replacements[character];

    });

}


/* ==========================================
   UNIVERSITY AUTOCOMPLETE
========================================== */

function searchUniversities(query) {

    if (!MGM_UNIVERSITY_BOX) return;

    MGM_UNIVERSITY_BOX.innerHTML = "";

    const search = mgmNormalize(query);

    if (!search) {

        MGM_UNIVERSITY_BOX.classList.remove("show");
        return;

    }

    if (typeof window.searchMGMUniversities !== "function") {

        MGM_UNIVERSITY_BOX.innerHTML =
            '<div class="suggestion-empty">University directory could not load. Please refresh the page.</div>';

        MGM_UNIVERSITY_BOX.classList.add("show");
        return;

    }

    const results =
        window.searchMGMUniversities(query, 20);

    if (!results.length) {

        MGM_UNIVERSITY_BOX.innerHTML = `
            <div class="suggestion-empty">
                No matching university was found.
                Please check the spelling or request institution verification.
            </div>
        `;

        MGM_UNIVERSITY_BOX.classList.add("show");
        return;

    }

    results.forEach(university => {

        const button = document.createElement("button");

        button.type = "button";

        button.innerHTML = `
            <strong>${mgmEscapeHTML(university.name)}</strong>
            <small>
                ${mgmEscapeHTML(university.state || "")}
                ${university.ownership
                    ? " • " + mgmEscapeHTML(university.ownership)
                    : ""}
            </small>
        `;

        button.addEventListener("click", () => {

            selectedUniversity = university.name;

            MGM_UNIVERSITY_INPUT.value = university.name;

            studentData.university = university.name;

            MGM_UNIVERSITY_BOX.innerHTML = "";
            MGM_UNIVERSITY_BOX.classList.remove("show");

            saveStudentData();

        });

        MGM_UNIVERSITY_BOX.appendChild(button);

    });

    MGM_UNIVERSITY_BOX.classList.add("show");

}


/* ==========================================
   COURSE SEARCH
========================================== */

function searchCourses(query) {

    if (!MGM_COURSE_BOX) return;

    MGM_COURSE_BOX.innerHTML = "";

    const search = mgmNormalize(query);

    if (!search) {

        MGM_COURSE_BOX.classList.remove("show");
        return;

    }

    const results = MGM_COURSES
        .filter(course => {

            return mgmNormalize(course).includes(search);

        })
        .sort((a, b) => {

            const first = mgmNormalize(a);
            const second = mgmNormalize(b);

            const firstStarts = first.startsWith(search);
            const secondStarts = second.startsWith(search);

            if (firstStarts && !secondStarts) return -1;
            if (!firstStarts && secondStarts) return 1;

            return a.localeCompare(b);

        })
        .slice(0, 20);


    if (!results.length) {

        MGM_COURSE_BOX.innerHTML = `
            <div class="suggestion-empty">
                No matching course was found in the current directory.
                Please check the spelling or request course verification.
            </div>
        `;

        MGM_COURSE_BOX.classList.add("show");
        return;

    }


    results.forEach(course => {

        const button = document.createElement("button");

        button.type = "button";

        button.textContent = course;

        button.addEventListener("click", () => {

            selectedCourse = course;

            MGM_COURSE_INPUT.value = course;

            studentData.course = course;

            MGM_COURSE_BOX.innerHTML = "";
            MGM_COURSE_BOX.classList.remove("show");

            saveStudentData();

        });

        MGM_COURSE_BOX.appendChild(button);

    });

    MGM_COURSE_BOX.classList.add("show");

}


/* ==========================================
   UNIVERSITY INPUT EVENTS
========================================== */

if (MGM_UNIVERSITY_INPUT) {

    MGM_UNIVERSITY_INPUT.addEventListener("input", function () {

        selectedUniversity = "";

        searchUniversities(this.value);

    });

}


/* ==========================================
   COURSE INPUT EVENTS
========================================== */

if (MGM_COURSE_INPUT) {

    MGM_COURSE_INPUT.addEventListener("input", function () {

        selectedCourse = "";

        searchCourses(this.value);

    });

}


/* ==========================================
   CLOSE DROPDOWN WHEN CLICKING OUTSIDE
========================================== */

document.addEventListener("click", function (event) {

    if (
        MGM_UNIVERSITY_INPUT &&
        MGM_UNIVERSITY_BOX &&
        !MGM_UNIVERSITY_INPUT.contains(event.target) &&
        !MGM_UNIVERSITY_BOX.contains(event.target)
    ) {

        MGM_UNIVERSITY_BOX.classList.remove("show");

    }

    if (
        MGM_COURSE_INPUT &&
        MGM_COURSE_BOX &&
        !MGM_COURSE_INPUT.contains(event.target) &&
        !MGM_COURSE_BOX.contains(event.target)
    ) {

        MGM_COURSE_BOX.classList.remove("show");

    }

});


/* ==========================================
   VALIDATION
========================================== */

function validateCurrentStep() {

    // STEP 1: Programme

    if (currentStep === 0) {

        const programme = document.querySelector(
            'input[name="programme"]:checked'
        );

        if (!programme) {

            alert("Please select your academic programme.");
            return false;

        }

        studentData.programme = programme.value;

    }


    // STEP 2: Full name

    else if (currentStep === 1) {

        const input = document.getElementById("fullName");

        if (!input || input.value.trim().length < 3) {

            alert("Please enter your full name.");
            return false;

        }

        studentData.fullName = input.value.trim();

    }


    // STEP 3: Target score

    else if (currentStep === 2) {

        const programme =
            studentData.programme.toLowerCase();

        if (
            programme.includes("after-school") ||
            programme.includes("after school")
        ) {

            studentData.targetScore = "Not applicable";

        } else {

            const input = document.getElementById("targetScore");

            if (!input || !input.value) {

                alert("Please select your target score.");
                return false;

            }

            studentData.targetScore = input.value;

        }

    }


    // STEP 4: University

    else if (currentStep === 3) {

        if (!selectedUniversity) {

            alert(
                "Please select a university from the suggestions. Typed names that are not in the directory cannot be accepted as verified institutions."
            );

            MGM_UNIVERSITY_INPUT.focus();

            return false;

        }

        studentData.university = selectedUniversity;

    }


    // STEP 5: Course

    else if (currentStep === 4) {

        if (!selectedCourse) {

            alert(
                "Please select a recognised course from the suggestions."
            );

            MGM_COURSE_INPUT.focus();

            return false;

        }

        studentData.course = selectedCourse;

    }


    saveStudentData();

    return true;

}


/* ==========================================
   NEXT BUTTON
========================================== */

function nextStep() {

    if (!validateCurrentStep()) return;

    if (currentStep < MGM_STEPS.length - 1) {

        showStep(currentStep + 1);

    } else {

        saveStudentData();

        window.location.href = "review.html";

    }

}


/* ==========================================
   BACK BUTTON
========================================== */

function previousStep() {

    if (currentStep > 0) {

        showStep(currentStep - 1);

    }

}


/* ==========================================
   RESTORE FORM VALUES
========================================== */

function fillSavedInformation() {

    const programmeInputs = document.querySelectorAll(
        'input[name="programme"]'
    );

    programmeInputs.forEach(input => {

        input.checked =
            input.value === studentData.programme;

    });

    const name = document.getElementById("fullName");

    const score = document.getElementById("targetScore");

    if (name) {

        name.value = studentData.fullName;

    }

    if (score) {

        score.value = studentData.targetScore;

    }

    if (MGM_UNIVERSITY_INPUT) {

        MGM_UNIVERSITY_INPUT.value = studentData.university;

        // Do not automatically trust an old typed value.
        // It must match a directory entry.

        const universities =
            window.MGM_UNIVERSITIES || [];

        const match = universities.find(university => {

            return mgmNormalize(university.name) ===
                mgmNormalize(studentData.university);

        });

        selectedUniversity = match ? match.name : "";

    }

    if (MGM_COURSE_INPUT) {

        MGM_COURSE_INPUT.value = studentData.course;

        const match = MGM_COURSES.find(course => {

            return mgmNormalize(course) ===
                mgmNormalize(studentData.course);

        });

        selectedCourse = match || "";

    }

}


/* ==========================================
   START MGM ONBOARDING
========================================== */

restoreStudentData();

fillSavedInformation();

showStep(0);

if (MGM_NEXT) {

    MGM_NEXT.addEventListener("click", nextStep);

}

if (MGM_BACK) {

    MGM_BACK.addEventListener("click", previousStep);

}

console.log("MGM onboarding system loaded successfully.");