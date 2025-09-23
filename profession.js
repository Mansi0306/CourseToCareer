document.addEventListener("DOMContentLoaded", () => {
    const professions = [
        "Software Engineer",
        "Doctor",
        "Data Scientist",
        "Graphic Designer",
        "Architect",
        "Lawyer",
        "Accountant",
        "Teacher",
        "Civil Engineer",
        "Mechanical Engineer",
        "Nurse",
        "Marketing Manager",
        "Financial Analyst",
        "Journalist",
        "Chef",
        "Pilot",
        "Interior Designer",
        "Electrician",
        "Pharmacist",
        "Psychologist"
    ].sort();

    const professionInput = document.getElementById("professionInput");
    const professionList = document.getElementById("professionList");
    const unsureCheckbox = document.getElementById("unsureCheckbox");

    function populateProfessions(list) {
        professionList.innerHTML = "";
        list.forEach(profession => {
            const li = document.createElement("li");
            li.textContent = profession;
            li.addEventListener("click", () => {
                professionInput.value = profession;
                professionList.style.display = "none";
                unsureCheckbox.checked = false; // Uncheck the 'I don't know' box
            });
            professionList.appendChild(li);
        });
        professionList.style.display = list.length > 0 ? "block" : "none";
    }

    // Event listeners
    professionInput.addEventListener("input", () => {
        const searchTerm = professionInput.value.toLowerCase();
        const filteredProfessions = professions.filter(prof =>
            prof.toLowerCase().includes(searchTerm)
        );
        populateProfessions(filteredProfessions);
        unsureCheckbox.checked = false; // Uncheck the 'I don't know' box
    });

    professionInput.addEventListener("focus", () => {
        populateProfessions(professions);
    });

    document.addEventListener("click", (e) => {
        if (!e.target.closest('.searchable-dropdown')) {
            professionList.style.display = "none";
        }
    });

    unsureCheckbox.addEventListener('change', () => {
        if (unsureCheckbox.checked) {
            professionInput.value = ""; // Clear the profession input field
            professionList.style.display = "none";
        }
    });

    document.getElementById("professionForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const selectedProfession = professionInput.value;

        if (unsureCheckbox.checked) {
            alert("You've chosen to explore! We'll start with a general interest questionnaire.");
            // You will replace this alert with code to redirect to the next page for a general survey.
        } else if (professions.includes(selectedProfession)) {
            alert(`You've selected: ${selectedProfession}! Now we can find universities for you.`);
            // You will replace this alert with code to redirect to a page for university suggestions.
        } else {
            alert("Please select a valid profession from the list or check the 'I don't know' box.");
        }
    });
});