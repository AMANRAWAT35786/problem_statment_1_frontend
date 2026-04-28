async function getData() {
    const url = "https://jsonplaceholder.typicode.com/users";

    const response = await fetch(url);
    const data = await response.json();

    const container = document.getElementById("container");

    data.forEach(user => {
        const div = document.createElement("div");
        div.innerHTML = `<h3>${user.name}</h3><p>${user.email}</p>`;
        container.appendChild(div);
    });
}

getData();