

let f2 = document.getElementById("f2")


f2.addEventListener("submit",(e)=>{
    e.preventDefault()

    let loginemail = document.getElementById("un").value
    let loginpass = document.getElementById("up").value

    console.log(loginemail , loginpass)

    // ! I will fetch the localstorage data 

    let signupEmail = localStorage.getItem("signupEmail")
    let signupPass = localStorage.getItem("signupPass")

    console.log(signupEmail, signupPass)

    if(loginemail == signupEmail && loginpass == signupPass)
    {
        alert("login done successfully")
        open("./home.html")
    }
    else{
        alert("wrong credentials")
    }

    
})