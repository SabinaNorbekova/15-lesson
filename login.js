let users = JSON.parse(localStorage.getItem("users")) || []
if(users.length === 0){
    users = [
        {firstName: "Ali", lastName: "Valiyev", email: "ali@gmail.com", password: "12345"},
        {firstName: "Laylo", lastName: "Karimova", email: "laylo@gmail.com", password: "qwerty"}
    ]
    localStorage.setItem("users", JSON.stringify(users))
}
document.getElementById("loginForm").addEventListener("submit", function(e){
    e.preventDefault()
    let email = document.getElementById("loginEmail").value.trim()
    let password = document.getElementById("loginPassword").value
    let user = users.find(user => user.email === email && user.password === password)
    if(user){
        alert(`Welcome, ${user.firstName}! You are logged in.`)
    } else {
        alert("Invalid email or password!")
    }
});
