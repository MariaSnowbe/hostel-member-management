const user = JSON.parse(localStorage.getItem("user"));

if (user) {

    document.querySelector("h2").innerText = user.name;

}