let form =document.querySelector('form');
console.log(form)

form.onsubmit = (e)=>{
    e.preventDefault();
    console.log("form submitted")

    let email = document.querySelectorAll('input')[0].value
    console.log(email)
    let password = document.querySelectorAll('input')[1].value
    console.log(password)

    let storeData = JSON.parse(localStorage.getItem('userDetails'))
    console.log(storeData)

    if(storeData){
        if(email === storeData.email && password === storeData.password){
            console.log("login Sucessfully");
            alert("you login sucessfully ")
            window.location.href = "../Home.html"
        }
        else{
            console.log("Invalid credential")
            alert("Invalid credential ")
        }
    }

}