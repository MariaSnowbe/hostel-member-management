const members = [
    {
        id: 1,
        name: "John",
        room: "101",
        phone: "9876543210"
    },
    {
        id: 2,
        name: "Maria",
        room: "102",
        phone: "9876543211"
    },
    {
        id: 3,
        name: "David",
        room: "103",
        phone: "9876543212"
    }
];

const table = document.getElementById("memberTable");

function loadMembers(data) {

    table.innerHTML = "";

    data.forEach(member => {

        table.innerHTML += `
        <tr>
            <td>${member.id}</td>
            <td>${member.name}</td>
            <td>${member.room}</td>
            <td>${member.phone}</td>
            <td>
                <button class="edit">Edit</button>
                <button class="delete">Delete</button>
            </td>
        </tr>
        `;

    });

}

loadMembers(members);

document.getElementById("search").addEventListener("keyup", function () {

    const value = this.value.toLowerCase();

    const result = members.filter(m => m.name.toLowerCase().includes(value));

    loadMembers(result);

});

document.getElementById("logoutBtn").onclick = function () {

    window.location.href = "login.html";

}