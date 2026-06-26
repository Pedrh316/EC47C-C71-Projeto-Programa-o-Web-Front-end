const usersList = document.getElementById("usersList");
const noUsersWarning = document.getElementById("no-users-warning");
const userSignUpForm = document.getElementById("userSignUpForm");
const limparBtn = document.getElementById("limparBtn");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const searchInput = document.getElementById("search");
const deleteAllUsersBtn = document.getElementById("deleteAllUsersBtn");
const submitBtn = document.getElementById("submitBtn");

const limpar = () => {
    nameInput.value = ""
    emailInput.value = "";
    searchInput.value = "";
}

const deleteAllUsers = () => {
    users = [];
    updateUsersList();
    updateUsersLocalStorage();
}

const getUsers = () => {
    try{
        res = JSON.parse(localStorage.getItem("users"));
        if(res == null){return [];}
        else {return JSON.parse(localStorage.getItem("users"));}
    } catch(e){ return []; }            
}

const updateUsersLocalStorage = (users) => {
    localStorage.setItem("users", JSON.stringify(users));
}

const saveUser = () => {
    const submitDate = new Date(Date.now()).toLocaleString("pt-BR"); 
    if(nameInput.value.trim() == "" || emailInput.value.trim() == "") return alert("Preencha os campos nome e email!");
    users = [{name:nameInput.value, email:emailInput.value, date:submitDate}, ...users];
    updateUsersLocalStorage(users)
    updateUsersList();
}

const deleteUser = (index) => {            
    users.splice(index, 1);
    updateUsersLocalStorage(users)
    updateUsersList();
}

const searchUsers = () => {
    console.log(searchInput.value);
    users = JSON.parse(localStorage.getItem("users"));
    if(searchInput.value.trim() != "") users = users.filter(user => user.name.includes(searchInput.value));
    updateUsersList();
}

const updateUsersList = () => {
    usersList.innerHTML = "";
    if(users == null) return;
    for(const [index, user] of users.entries()){
        let li = document.createElement("li");                
        li.className = "usersListItem";
        li.innerHTML = `
        <div>
            <p><b>Nome</b>:${user.name}</p>
            <p><b>Email</b>:${user.email}</p>
            <p><b>Data de envio</b>: ${user.date}</p>
            </div>
            <div>
                <button class="deleteBtn" onclick="deleteUser(${index})">
                    Deletar
                    <img class="icon" src="./icons/trash.svg" alt="delete"/>
                </button>
            </div>
        `;
        usersList.appendChild(li);
    }
    
    noUsersWarning.style.display = users.length == 0 ? "block" : "none";            
}
        
let users = getUsers();
updateUsersList();

submitBtn.addEventListener("click", (e) => {    
    saveUser();
})            

limparBtn.addEventListener("click", limpar);

deleteAllUsersBtn.addEventListener("click", deleteAllUsers);