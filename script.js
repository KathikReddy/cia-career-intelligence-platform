
const searchForm = document.getElementById("search-form");
const skillInput = document.getElementById("skill");
const locationInput = document.getElementById("location");
const jobCards = document.querySelectorAll(".job-card");
const emptyState = document.getElementById("empty-state");

function filterJobs() {
    const selectedSkill = skillInput.value.trim().toLowerCase();
    const selectedLocation = locationInput.value.toLowerCase();

    let visibleCount = 0;

    jobCards.forEach((card) => {
        const paragraphs = [...card.querySelectorAll("p")];

        const skills = paragraphs
            .find(p => p.textContent.startsWith("Skills:"))
            .textContent.replace("Skills:", "")
            .toLowerCase()
            .split(",")
            .map(skill => skill.trim());

        const location = paragraphs
            .find(p => p.textContent.startsWith("Location:"))
            .textContent.replace("Location:", "")
            .trim()
            .toLowerCase();

        const matchesSkill =
            selectedSkill === "" ||
            skills.some(skill => skill === selectedSkill);

        const matchesLocation =
            selectedLocation === "" ||
            location === selectedLocation;

        const isMatch = matchesSkill && matchesLocation;

        card.hidden = !isMatch;

        if (isMatch) {
            visibleCount++;
        }
    });

    emptyState.hidden = visibleCount !== 0;
}

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    filterJobs();
});

skillInput.addEventListener("input", filterJobs);
locationInput.addEventListener("change", filterJobs);

filterJobs();
