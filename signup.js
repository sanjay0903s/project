

let f1 = document.getElementById("f1")

// console.log(f1)


f1.addEventListener("submit",(e)=>{

    e.preventDefault()

    let username = document.getElementById("username").value 
    let userpass = document.getElementById("userpass").value 
    let useremail = document.getElementById("useremail").value 

    console.log(username,userpass,useremail)

    // ! storing the data in the localstorage 

    localStorage.setItem("signupName",username)
    localStorage.setItem("signupPass",userpass)
    localStorage.setItem("signupEmail",useremail)

    console.log("submitted")

    alert("singup done successfully")

    open("./login.html")
})

