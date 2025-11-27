const form = document.getElementById("todoForm");
const input = document.getElementById("todoInput");
const email = document.getElementById("todoEmail");
const list = document.getElementById("todoList");

form.addEventListener("submit", (event) => {
    event.preventDefault(); 

    const inputText = input.value.trim();
    const emailText = email.value.trim();
    if (!inputText || !emailText) return;

    const tr = document.createElement("tr");

    tr.innerHTML = `
    <td class="task-name">${inputText}</td>
    <td class="task-email">${emailText}</td>
    <td>
        <button class="delete">Xoá</button>
    </td>
    `;

    const deleteBtn = tr.querySelector(".delete");

    deleteBtn.addEventListener("click", () => {
        tr.remove();
    });

    list.appendChild(tr);

    input.value = "";
    email.value = "";
    
    input.focus();


});