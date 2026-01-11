var ul = document.getElementById('ul');

function addTodo() {
    var input = document.getElementById('inp');

    if (input.value.trim() === "") {
        alert("Please enter a todo");
        return;
    }

    // create li
    var li = document.createElement('li');
    li.appendChild(document.createTextNode(input.value));
    ul.appendChild(li);

    input.value = "";

    // edit button
    var editBtn = document.createElement('button');
    editBtn.innerHTML = "Edit";
    li.appendChild(editBtn);

    editBtn.addEventListener('click', function () {
        editTodo(this);
    });

    // delete button
    var deleteBtn = document.createElement('button');
    deleteBtn.innerHTML = "Delete";
    li.appendChild(deleteBtn);

    deleteBtn.addEventListener('click', function () {
        deleteTodo(this);
    });
}

function deleteTodo(e) {
    e.parentNode.remove();
}

function editTodo(e) {
    var oldValue = e.parentNode.firstChild.nodeValue;
    var newValue = prompt("Edit todo", oldValue);

    if (newValue !== null && newValue.trim() !== "") {
        e.parentNode.firstChild.nodeValue = newValue;
    }
}

function deleteAll() {
    if (ul.children.length === 0) {
        alert("No todos to delete");
        return;
    }
    ul.innerHTML = "";
}
