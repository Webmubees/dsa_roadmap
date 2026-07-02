// ===========================
// Elements
// ===========================

const roadmapContainer = document.getElementById("roadmap");
const themeBtn = document.getElementById("themeBtn");
const searchBox = document.getElementById("search");

// ===========================
// Theme
// ===========================

loadTheme();

themeBtn.addEventListener("click", toggleTheme);

// ===========================
// Initialize
// ===========================

renderRoadmap();
updateDashboard();

// ===========================
// Theme Functions
// ===========================

function loadTheme() {

    const theme = localStorage.getItem("theme");

    if (theme === "dark") {

        document.body.classList.add("dark");
        themeBtn.textContent = "☀️ Light";

    }

}

function toggleTheme() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");
        themeBtn.textContent = "☀️ Light";

    } else {

        localStorage.setItem("theme", "light");
        themeBtn.textContent = "🌙 Dark";

    }

}

// ===========================
// Render Categories
// ===========================

function renderRoadmap() {

    roadmapContainer.innerHTML = "";

    roadmap.forEach((category, categoryIndex) => {

        const card = document.createElement("div");

        card.className = "card";

        let topicsHTML = "";

        category.topics.forEach((topic, topicIndex) => {

            const id = `${categoryIndex}-${topicIndex}`;

            const checked =
                localStorage.getItem(id) === "true"
                    ? "checked"
                    : "";

            topicsHTML += `

            <label class="topic">

                <input
                    type="checkbox"
                    data-id="${id}"
                    ${checked}
                >

                <span>${topic}</span>

            </label>

            `;

        });

        card.innerHTML = `

        <div class="card-header">

            <div class="left">

                <span class="arrow">▶</span>

                <span class="title">

                    ${category.title}

                </span>

            </div>

            <div class="right">

                <span class="count">

                    0/${category.topics.length}

                </span>

            </div>

        </div>

        <div class="mini-progress">

            <div class="mini-fill"></div>

        </div>

        <div class="card-body">

            ${topicsHTML}

        </div>

        `;

        roadmapContainer.appendChild(card);

    });

}

// ===========================
// Expand / Collapse
// ===========================

document.addEventListener("click", function (e) {

    const header = e.target.closest(".card-header");

    if (!header) return;

    const body = header.nextElementSibling.nextElementSibling;

    const arrow = header.querySelector(".arrow");

    if (body.style.display === "block") {

        body.style.display = "none";
        arrow.textContent = "▶";

    } else {

        body.style.display = "block";
        arrow.textContent = "▼";

    }

});

// ===========================
// Checkbox
// ===========================

document.addEventListener("change", function (e) {

    if (!e.target.matches("input[type='checkbox']"))
        return;

    localStorage.setItem(

        e.target.dataset.id,

        e.target.checked

    );

    updateDashboard();

});

// ===========================
// Search
// ===========================

searchBox.addEventListener("input", function () {

    const value =
        searchBox.value.toLowerCase();

    document.querySelectorAll(".card").forEach(card => {

        const text =
            card.innerText.toLowerCase();

        card.style.display =
            text.includes(value)
                ? "block"
                : "none";

    });

});

// ===========================
// Dashboard
// ===========================

function updateDashboard() {

    let total = 0;
    let completed = 0;

    document.querySelectorAll(".card").forEach(card => {

        const boxes =
            card.querySelectorAll("input");

        const checked =
            card.querySelectorAll("input:checked");

        total += boxes.length;
        completed += checked.length;

        const percent =
            Math.round(
                checked.length /
                boxes.length *
                100
            );

        card.querySelector(".count").textContent =
            `${checked.length}/${boxes.length}`;

        card.querySelector(".mini-fill").style.width =
            percent + "%";

        boxes.forEach(box => {

            const label = box.parentElement;

            if (box.checked) {

                label.classList.add("completed");

            } else {

                label.classList.remove("completed");

            }

        });

    });

    const remaining =
        total - completed;

    const overall =
        total === 0
            ? 0
            : Math.round(
                completed / total * 100
            );

    document.getElementById("overallProgress").style.width =
        overall + "%";

    document.getElementById("overallText").textContent =
        `${completed}/${total} Topics (${overall}%)`;

    document.getElementById("categoryCount").textContent =
        roadmap.length;

    document.getElementById("completedCount").textContent =
        completed;

    document.getElementById("remainingCount").textContent =
        remaining;

    updateBadges(overall);

}

// ===========================
// Badges
// ===========================

function updateBadges(percent) {

    document.getElementById("badge25")
        .classList.toggle("active", percent >= 25);

    document.getElementById("badge50")
        .classList.toggle("active", percent >= 50);

    document.getElementById("badge75")
        .classList.toggle("active", percent >= 75);

    document.getElementById("badge100")
        .classList.toggle("active", percent === 100);

}