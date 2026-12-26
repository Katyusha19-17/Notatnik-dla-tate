const nameInput = document.getElementById("name");
const surnameInput = document.getElementById("surname");
const addButton = document.getElementById("addButton");
const userList = document.getElementById("userList");

async function renderUsers() {
    const users = await getUsers();

    userList.innerHTML = "";

    users.forEach(user => {
        const div = document.createElement("div");
        div.className = "user";

        const info = document.createElement("span");
        info.textContent = `${user.id}. ${user.name} ${user.surname}`;

        const button = document.createElement("button");
        button.textContent = "Usuń";

        button.addEventListener("click", async () => {
            await deleteUser(user.id);
            renderUsers();
        });

        div.append(info, button);
        userList.appendChild(div);
    });
}

addButton.addEventListener("click", async () => {
    const name = nameInput.value.trim();
    const surname = surnameInput.value.trim();

    if (!name || !surname) {
        alert("Uzupełnij wszystkie pola!");
        return;
    }

    await addUser(name, surname);

    nameInput.value = "";
    surnameInput.value = "";

    renderUsers();
});

async function startApplication() {
    try {
        await openDatabase();
        await renderUsers();
    } catch (error) {
        console.error(error);
        alert("Nie udało się otworzyć lokalnej bazy danych.");
    }
}

startApplication();