
const newItem = document.querySelector("#new-item");
const addButton = document.querySelector("#add");
const list = document.querySelector("#list");

addButton.addEventListener("click", function () {
    const itemText = newItem.value.trim();

    if (itemText === "") {
        return;
    }

    const li = document.createElement("li");
    li.textContent = itemText;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function () {
        li.remove();
    });

    li.appendChild(deleteButton);
    list.appendChild(li);

    newItem.value = "";
});

newItem.addEventListener("input", function () {
    newItem.style.backgroundColor = newItem.value.trim() !== "" ? "lightyellow" : "white";
});


