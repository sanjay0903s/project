

let username = localStorage.getItem("signupName")



let user = document.getElementById("user")

user.innerText = username



let logout = document.getElementById("logout")


logout.addEventListener("click",()=>{

    open("./signup.html")
})


let main = document.getElementById("main")

let getData = async ()=>{

    let res = await fetch("https://fakestoreapi.com/products")
    let data = await res.json()
    console.log(data)

    data.map((ele)=>{
         let div = document.createElement("div")
         div.classList.add("card")

         div.innerHTML = `<img src= ${ele.image}> <h2> title is : ${ele.title.slice(0,15)}... </h2> <h3>price is : ${ele.price}</h3> <h3> rating is : ${ele.rating.rate}</h3> `

         main.append(div)
    })
}

getData()