let btnLogin = document.getElementById('btnLogin')
btnLogin.onclick = () => {
    let username = document.getElementById('username').value.trim()
    let password = document.getElementById('password').value.trim()

    console.log(username)
    console.log(password)

    let user = JSON.parse(localStorage.getItem('user register'))
    console.log(user)

    if(username != user.username){
        alert('Sai username')
    }
    else if(password != user.password){
        alert('Sai Password')
    }
    else{
        alert('Đăng nhập thành công')
    }
}