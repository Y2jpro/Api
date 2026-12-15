let form = document.getElementById("login-form");

const message = document.getElementById("message");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    try {
        let response = await fetch("/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

    let data = await response.json();  
localStorage.setItem("token",data.token);
    message.textContent = data.message;
        if(response.ok){     
    message.className = "success"; 
          
      setTimeout(() => {
 window.location.href = "/dashboard.html";
}, 2100);  
        }else{ 
  message.className = "error"; 
        }
    } catch (error) {
        console.log(error);
    }
});