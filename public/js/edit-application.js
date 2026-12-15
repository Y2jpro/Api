

const params = new URLSearchParams(window.location.search);

const applicationId = params.get("id");

async function loadApplication() {

    const token = localStorage.getItem("token");

    try {

        const response = await fetch("/api/dashboard/data", {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const data = await response.json();

        const application = data.applications.find((app) => {
            return app.app_id === Number(applicationId);
        });

        const companySelect = document.getElementById("company-id");

companySelect.value = application.company_id;
      
document.getElementById("role").value = application.role;
      
document.getElementById("status").value = application.status;

      //alert(application.applied_date);
      
      document.getElementById("applied-date").value =
    application.applied_date.split("T")[0];

document.getElementById("notes").value = application.notes || "";
      
      
    } catch (err) {
        console.log(err);
    }
}

//loadApplication(); 

async function loadCompanies() {

    const token = localStorage.getItem("token");

    try {

        const response = await fetch("/api/companies/list", {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

     const data = await response.json();
      //alert(JSON.stringify(data));
        const companySelect = document.getElementById("company-id");

        data.companies.forEach((company) => {

            const option = document.createElement("option");

            option.value = company.company_id;
            option.textContent = company.company_name;

            companySelect.appendChild(option);
            
        });

    } catch (err) {
        console.log(err);
    }
} 


async function initializeEditPage() {
    await loadCompanies();
    await loadApplication();
}

initializeEditPage(); 

const form = document.getElementById("edit-application-form");

const showToast = (message) => {

    const toast = document.getElementById("toast");
    const toastMessage = document.getElementById("toast-message");

    toastMessage.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
};


form.addEventListener("submit", async (e) => {

    e.preventDefault();
//alert("Update button clicked!");
const company_id = Number(document.getElementById("company-id").value);

const role = document.getElementById("role").value;

const status = document.getElementById("status").value;

const applied_date = document.getElementById("applied-date").value;

const notes = document.getElementById("notes").value;

  const token = localStorage.getItem("token");

const response = await fetch(`/api/applications/${applicationId}`, {
    method: "PUT",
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
    showToast("Application updated successfully!");

    setTimeout(() => {
        window.location.href = "/dashboard.html";
    }, 500);

} else {

    showToast(data.message);

}
});