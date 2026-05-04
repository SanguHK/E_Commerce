let profileimage = document.getElementById('ProfileImage')
console.log(profileimage)

let storedata = JSON.parse(localStorage.getItem('userDetails'));
console.log(storedata)

let image = storedata.imageurl;
console.log(image)
profileimage.src = `${image}`

function displaywishItems(){
    let productContainer = document.getElementById('product-container')
    console.log(productContainer)

    let wishlist = JSON.parse(localStorage.getItem('wish'))|| [];
    console.log(wishlist)

    let total = 0 ;

     if(wishlist.length === 0){
        productContainer.innerHTML = "<h2>Your wishlist is empty</h2>";
        document.getElementById('total').innerHTML = "";
        return;
    }
    productContainer.innerHTML = wishlist.map((item , index)=>{
        total += item.productPrice;
        return `
        <div class="product-card">
            <img src="${item.productImage}" alt="">
            <h2>${item.prouductName}</h2>
            <p>${item.productPrice}</p>
            <button onclick="RemoveItem(${index})">Remove wish Item</button>
        </div>
        `
    }).join('');
    document.getElementById('total').innerHTML = `Total : ₹ ${total}`
}
displaywishItems();

function RemoveItem(index){
    let wish=JSON.parse(localStorage.getItem('wish'))|| [];
    console.log(wish)
    // let product=cart.find((p)=>p.index===id)

    wish.splice(index,1);  
    localStorage.setItem('wish' ,JSON.stringify(wish));
    displaywishItems();
}

function clearWishlist(){
    let res=confirm("Are you sure you want to remove all items from the wishlist??")
    if(res){
        localStorage.setItem('wish',JSON.stringify([]))
        displaywishItems()
    }
}