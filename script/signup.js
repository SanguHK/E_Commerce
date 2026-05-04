let form = document.querySelector('form')
console.log(form) 

form.onsubmit = (e)=>{
    e.preventDefault();
    console.log("form submitted")

    let inputbox = document.querySelectorAll('input');
    console.log(inputbox)

     //To store it in a single obje
     // ct 
    let userDetails = {}

    inputbox.forEach((input)=>{
        console.log(input.name +":"+input.value)
         //To append the details to an object 
         userDetails[input.name] = input.value

    })
    console.log(userDetails)

    let jsonObj = JSON.stringify(userDetails);
    console.log(jsonObj)

    localStorage.setItem('userDetails',jsonObj)
    alert("user Signuped sucessfully")
    window.location.href = "../login.html"
}