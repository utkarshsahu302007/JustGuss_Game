let input = document.querySelectorAll("input")
let button = document.querySelector("#submit")
let container = document.querySelector(".container")

function userData(input) {
    container.classList.add("displayNone")

    let name = input[0].value
    let email = input[1].value
    let password = input[2].value
    let h1 = document.createElement("h1")
    let h2 = document.createElement("h2")
    let h3 = document.createElement("h3")

    h1.textContent = name
    h2.textContent = email
    h3.textContent = password
    document.body.appendChild(h1)
    document.body.appendChild(h2)
    document.body.appendChild(h3)
}

button.addEventListener("click", function () {
    let nameregex = /^[A-Za-z\s]+$/;
    let emailregex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    let passwordregex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    let name = input[0].value
    let email = input[1].value
    let password = input[2].value
    if (nameregex.test(name) && emailregex.test(email) && passwordregex.test(password)) {
        sessionStorage.setItem("name", name)
        sessionStorage.setItem("email", email)
        sessionStorage.setItem("password", password)
        userData(input);
    } else {
        alert("Invalid data")
        return 0;
    }
})
