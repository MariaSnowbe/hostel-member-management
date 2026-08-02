const user = JSON.parse(localStorage.getItem("user"));

if (!user) {
    window.location.href = "login.html";
}

document.getElementById("username").innerText = "Welcome, " + user.name;

document.getElementById("logoutBtn").addEventListener("click", function () {

    localStorage.removeItem("user");

    alert("Logged out successfully.");

    window.location.href = "login.html";

});