document.getElementById("registerForm").addEventListener("submit", function (event) {
    event.preventDefault(); 

    let isValid = true;

    
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    
    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("passwordError").textContent = "";

   
    if (name === "") {
        document.getElementById("nameError").textContent = "Name is required";
        isValid = false;
    }

   
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (email === "") {
        document.getElementById("emailError").textContent = "Email is required";
        isValid = false;
    } else if (!email.match(emailPattern)) {
        document.getElementById("emailError").textContent = "Invalid email format";
        isValid = false;
    }

   
    if (password === "") {
        document.getElementById("passwordError").textContent = "Password is required";
        isValid = false;
    } else if (password.length < 6) {
        document.getElementById("passwordError").textContent =
            "Password must be at least 6 characters";
        isValid = false;
    }

    
    if (isValid) {
        alert("Form submitted successfully!");
        document.getElementById("registerForm").reset();
    }
});
