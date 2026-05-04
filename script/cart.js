let profileimage = document.getElementById('ProfileImage')
console.log(profileimage)

let storedata = JSON.parse(localStorage.getItem('userDetails'));
console.log(storedata)

let image = storedata.imageurl;
console.log(image)
profileimage.src = `${image}`

function displayCartItems(){
    let productContainer = document.getElementById('product-container')
    console.log(productContainer)

    let cart = JSON.parse(localStorage.getItem('cart'))|| [];
    console.log(cart)

    let total = 0 ;

     if(cart.length === 0){
        productContainer.innerHTML = "<h2>Your cart is empty</h2>";
        document.getElementById('total').innerHTML = "";
        return;
    }
    productContainer.innerHTML = cart.map((item , index)=>{
        total += item.productPrice;
        return `
        <div class="product-card">
            <img src="${item.productImage}" alt="">
            <h2>${item.prouductName}</h2>
            <p>${item.productPrice}</p>
            <button onclick="RemoveItem(${index})">Remove Item</button>
        </div>
        `
    }).join('');
    document.getElementById('total').innerHTML = `Total : ₹ ${total}`
}
displayCartItems();

function RemoveItem(index){
    let cart=JSON.parse(localStorage.getItem('cart'))|| [];

    // let product=cart.find((p)=>p.index===id)

    cart.splice(index,1);  
    localStorage.setItem('cart'  ,JSON.stringify(cart));
    displayCartItems();
}

function clearCart(){
    let res=confirm("Are you sure you want to remove all items form the cart??")
    if(res){
        localStorage.setItem('cart',JSON.stringify([]))
        displayCartItems()

        window.location.href='../Home.html'
    }
}

function checkout(){
    alert("Thank you for shopping with us❤️")
    localStorage.setItem('cart',JSON.stringify([]))
        displayCartItems()

        window.location.href='../Home.html'

}