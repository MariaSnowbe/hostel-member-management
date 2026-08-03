const form = document.getElementById("memberForm");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const member = {
        name: document.getElementById("name").value,
        gender: document.getElementById("gender").value,
        age: document.getElementById("age").value,
        phone: document.getElementById("phone").value,
        email: document.getElementById("email").value,
        room: document.getElementById("room").value,
        address: document.getElementById("address").value
    };

    let members = JSON.parse(localStorage.getItem("members")) || [];

    member.id = members.length + 1;

    members.push(member);

    localStorage.setItem("members", JSON.stringify(members));

    alert("Member Added Successfully!");

    window.location.href = "members.html";

});