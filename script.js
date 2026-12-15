
/* CAMPUSCONNECT INTERNSHIP DATA */

const internships = [

    {
        id: 1,
        title: "Frontend Developer",
        company: "Google",
        category: "Web Development",
        stipend: "₹10,000/month",
        duration: "3 Months",
        location: "Remote",
        icon: "🌐"
    },

    {
        id: 2,
        title: "Python Developer",
        company: "Microsoft",
        category: "Python",
        stipend: "₹12,000/month",
        duration: "2 Months",
        location: "Remote",
        icon: "🐍"
    },

    {
        id: 3,
        title: "UI/UX Designer",
        company: "Adobe",
        category: "UI/UX Design",
        stipend: "₹8,000/month",
        duration: "3 Months",
        location: "Hybrid",
        icon: "🎨"
    },

    {
        id: 4,
        title: "Data Science Intern",
        company: "IBM",
        category: "Data Science",
        stipend: "₹15,000/month",
        duration: "3 Months",
        location: "Remote",
        icon: "📊"
    },

    {
        id: 5,
        title: "AI Developer",
        company: "NVIDIA",
        category: "Artificial Intelligence",
        stipend: "₹18,000/month",
        duration: "4 Months",
        location: "Hybrid",
        icon: "🤖"
    },

    {
        id: 6,
        title: "Web Developer",
        company: "Infosys",
        category: "Web Development",
        stipend: "₹9,000/month",
        duration: "2 Months",
        location: "On-site",
        icon: "💻"
    }

];


/* SAVED INTERNSHIPS */

let savedJobs = JSON.parse(
    localStorage.getItem("savedJobs")
) || [];


/* DISPLAY INTERNSHIPS */

function displayJobs(jobList, containerId) {

    const container = document.getElementById(containerId);

    container.innerHTML = "";

    jobList.forEach(function(job) {

        const isSaved = savedJobs.includes(job.id);

        const card = document.createElement("div");

        card.className = "job-card";

        card.innerHTML = `

            <div class="company-logo">
                ${job.icon}
            </div>

            <h3>${job.title}</h3>

            <p class="company-name">
                ${job.company}
            </p>

            <div class="job-details">

                <p>📚 ${job.category}</p>

                <p>💰 ${job.stipend}</p>

                <p>⏳ ${job.duration}</p>

                <p>📍 ${job.location}</p>

            </div>

            <div class="job-actions">

                <button class="apply-btn"
                    onclick="applyJob('${job.title}')">
                    Apply Now
                </button>

                <button class="save-btn ${isSaved ? "saved" : ""}"
                    onclick="toggleSave(${job.id})">

                    ${isSaved ? "✓ Saved" : "♡ Save"}

                </button>

            </div>

        `;

        container.appendChild(card);

    });

}


/* SEARCH INTERNSHIPS */

function searchJobs() {

    const searchText = document
        .getElementById("searchInput")
        .value.toLowerCase();

    const category = document
        .getElementById("categoryFilter")
        .value;

    const filteredJobs = internships.filter(function(job) {

        const matchesSearch =
            job.title.toLowerCase().includes(searchText) ||
            job.company.toLowerCase().includes(searchText) ||
            job.category.toLowerCase().includes(searchText);

        const matchesCategory =
            category === "all" ||
            job.category === category;

        return matchesSearch && matchesCategory;

    });

    displayJobs(filteredJobs, "jobContainer");

    document.getElementById("noResults").style.display =
        filteredJobs.length === 0 ? "block" : "none";

}


/* SEARCH WHILE TYPING */

document.getElementById("searchInput")
    .addEventListener("input", searchJobs);


/* FILTER WHEN CATEGORY CHANGES */

document.getElementById("categoryFilter")
    .addEventListener("change", searchJobs);


/* SAVE AND UNSAVE INTERNSHIPS */

function toggleSave(id) {

    if (savedJobs.includes(id)) {

        savedJobs = savedJobs.filter(function(jobId) {
            return jobId !== id;
        });

        alert("Internship removed from saved list.");

    } else {

        savedJobs.push(id);

        alert("Internship saved successfully!");

    }

    localStorage.setItem(
        "savedJobs",
        JSON.stringify(savedJobs)
    );

    searchJobs();

    displaySavedJobs();

}


/* DISPLAY SAVED INTERNSHIPS */

function displaySavedJobs() {

    const savedList = internships.filter(function(job) {

        return savedJobs.includes(job.id);

    });

    displayJobs(savedList, "savedJobs");

    document.getElementById("emptyMessage").style.display =
        savedList.length === 0 ? "block" : "none";

}


/* APPLY BUTTON */

function applyJob(jobName) {

    alert(
        "You selected " + jobName +
        " internship!\n\nThis is a demonstration project. " +
        "Actual applications are not submitted."
    );

}


/* OPEN STUDENT DASHBOARD */

function openDashboard() {

    const dashboard = document.getElementById("dashboard");

    const loginSection = document.getElementById("loginSection");

    dashboard.style.display = "block";

    loginSection.style.display = "none";

    displaySavedJobs();

    dashboard.scrollIntoView({
        behavior: "smooth"
    });

}


/* OPEN LOGIN / REGISTRATION */

function openLogin() {

    document.getElementById("loginSection").style.display = "block";

    document.getElementById("dashboard").style.display = "none";

    document.getElementById("loginSection").scrollIntoView({
        behavior: "smooth"
    });

}


/* STUDENT PROFILE REGISTRATION */

document.getElementById("loginForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document
            .getElementById("studentName")
            .value.trim();

        const email = document
            .getElementById("studentEmail")
            .value.trim();

        if (!name || !email) {

            alert("Please enter your details.");

            return;

        }

        // Save demo profile on this browser
        localStorage.setItem("studentName", name);

        localStorage.setItem("studentEmail", email);

        document.getElementById("welcomeMessage").innerText =
            "Welcome, " + name + "! Here are your saved internships.";

        alert("Your demo student profile has been created!");

        document.getElementById("loginSection").style.display = "none";

        openDashboard();

    });


/* INITIAL WEBSITE LOAD */

displayJobs(internships, "jobContainer");

displaySavedJobs();


