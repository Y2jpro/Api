

let Dashboard = async ()=>{
  const token = localStorage.getItem("token"); 
  

  // no token saved = not logged in
  if (!token) {
    window.location.href = "/login.html";
    return;
  }
  
  try {
    let response = await fetch("/api/dashboard/data", {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`
            }
        });


    
    // token expired / revoked / fake = log in again
    if (response.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login.html";
      return;
    }

    let data = await response.json();
    //actuall data 
    //alert(data.Count);
    
     document.getElementById("total-count").textContent = data.Count;

document.getElementById("profile-email").textContent = data.userEmail;

 // Display application count
document.getElementById("total-count").textContent = data.Count;

// Display email
document.getElementById("profile-email").textContent = data.userEmail; 

const applicationList = document.getElementById("application-list");
const emptyState = document.getElementById("empty-state");

applicationList.innerHTML = "";

if (data.applications.length === 0) {

    emptyState.style.display = "block";

} else {

    emptyState.style.display = "none";

    data.applications.forEach((application) => {

        const row = document.createElement("tr");

        const company = document.createElement("td");
        company.textContent = application.company_name;

        const role = document.createElement("td");
        role.textContent = application.role;

        const date = document.createElement("td");
date.textContent = application.applied_date.split("T")[0];

        const status = document.createElement("td");
status.textContent = application.status;
      
        const actions = document.createElement("td");
actions.classList.add("action-buttons");


      
 const deleteBtn = document.createElement("button");
deleteBtn.textContent = "Delete";
deleteBtn.classList.add("delete-btn");

deleteBtn.addEventListener("click", () => {
  selectedApplicationId = application.app_id;
  deleteModal.style.display = "flex";
});

  actions.appendChild(deleteBtn); 
      
const editBtn = document.createElement("button");
editBtn.textContent = "Edit";
editBtn.classList.add("edit-btn");

editBtn.addEventListener("click", () => {
    window.location.href = `/edit-application.html?id=${application.app_id}`;
});

actions.appendChild(editBtn);
      
        row.append(company, status, role, date, actions);

        applicationList.appendChild(row);

    });

}
  }catch(err){
    console.log(err);
  }
}  


document.getElementById("add-application-btn")
.addEventListener("click", () => {
    window.location.href = "/add-application.html";

});

Dashboard();

let selectedApplicationId = null;

const deleteModal = document.getElementById("delete-modal");

document.getElementById("cancel-delete").addEventListener("click", () => {
  deleteModal.style.display = "none";
  selectedApplicationId = null;
});


document.getElementById("confirm-delete").addEventListener("click", async () => {

  const token = localStorage.getItem("token");

  try {
    const response = await fetch(`/api/applications/${selectedApplicationId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await response.json();

    if (response.ok) {
      deleteModal.style.display = "none";
      selectedApplicationId = null;

showToast("Application deleted successfully!");
      Dashboard();
    } else {
      showToast(data.message);
    }

  } catch (err) {
    console.log(err);
  }

}); 


const showToast = (message) => {
  const toast = document.getElementById("toast");
  const toastMessage = document.getElementById("toast-message");

  toastMessage.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
};

