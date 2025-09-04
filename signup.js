let users = JSON.parse(localStorage.getItem("users")) || []
document.getElementById("signupForm").addEventListener("submit", function(e){
    e.preventDefault()
    let firstName = document.getElementById("firstName").value.trim()
    let lastName = document.getElementById("lastName").value.trim()
    let email = document.getElementById("email").value.trim()
    let password = document.getElementById("password").value
    let confirmPassword = document.getElementById("confirmPassword").value;
    if(!firstName || !lastName || !email || !password || !confirmPassword){
        alert("Please fill in all fields")
        return
    }
    if(password !== confirmPassword){
        alert("Passwords do not match!")
        return
    }
    let existingUser = users.find(user => user.email === email)
    if(existingUser){
        alert("This email is already registered!")
        return
    }
    let newUser = { firstName, lastName, email, password }
    users.push(newUser)
    localStorage.setItem("users", JSON.stringify(users))
    alert("Sign Up successful!")
    window.location.href = "login.html"
});
