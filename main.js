let btnRegister = document.getElementById('btnRegister')
btnRegister.onclick = () => {
    let username = document.getElementById('username').value.trim()
    let password = document.getElementById('password').value.trim()
    let name = document.getElementById('name').value.trim()

    console.log(username)
    console.log(password)
    console.log(name)

    let user = {
        username: username,
        password: password,
        name: name,
    }

    localStorage.setItem('user register', JSON.stringify(user))
}