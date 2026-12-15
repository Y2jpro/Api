
// Load companies into dropdown

async function loadCompanies() {

    try {

        const token = localStorage.getItem("token");

        const response = await fetch("/api/companies/list", {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const data = await response.json();

        const companySelect = document.getElementById("company-id");

        data.companies.forEach((company) => {

            const option = document.createElement("option");

            option.value = company.company_id;
            option.textContent = company.company_name;

            companySelect.appendChild(option);

        });

    } catch (err) {

        console.log("Error loading companies:", err);

    }
}
loadCompanies();


// Handle application form submission

const form = document.getElementById("application-form");

const successMessage = document.getElementById("success-message");
const errorMessage = document.getElementById("error-message");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const company_id = Number(document.getElementById("company-id").value);
    const role = document.getElementById("role").value;
    const status = document.getElementById("status").value;
    const applied_date = document.getElementById("applied-date").value;
    const notes = document.getElementById("notes").value;

    const token = localStorage.getItem("token");

    const response = await fetch("/api/applications", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
            company_id,
            role,
            status,
            applied_date,
            notes
        })
    });

    const data = await response.json();

if (response.ok) {

     form.querySelectorAll("input, select, textarea, button").forEach((element) => {
    element.disabled = true;
});
  
    successMessage.style.display = "block";
    successMessage.textContent = "Application created successfully!";

    setTimeout(() => {
        window.location.assign("/dashboard.html");
    }, 2000);

} else {

    errorMessage.style.display = "block";
    errorMessage.textContent = data.message;

}

});