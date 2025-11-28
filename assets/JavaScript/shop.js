// if (document.readyState == 'loading') {
//     document.addEventListener('DOMContentLoaded', ready)
// } else {
//     ready()
// }

// function ready() {
//     let removeCartItemButtons = document.getElementsByClassName('btn-danger')
//     for (let i = 0; i < removeCartItemButtons.length; i++) {
//         let button = removeCartItemButtons[i]
//         button.addEventListener('click', removeCartItem)
//     }

//     let quantityInputs = document.getElementsByClassName('cart-quantity-input')
//     for (let i = 0; i < quantityInputs.length; i++) {
//        let input = quantityInputs[i]
//         input.addEventListener('change', quantityChanged)
//     }

//    let addToCartButtons = document.getElementsByClassName('shop-item-button')
//     for (let i = 0; i < addToCartButtons.length; i++) {
//         let button = addToCartButtons[i]
//         button.addEventListener('click', addToCartClicked)
//     }

//     document.getElementsByClassName('btn-purchase')[0].addEventListener('click', purchaseClicked)
// }


// function purchaseClicked() {
//     alert('Thank you for your purchase')
//     var cartItems = document.getElementsByClassName('cart-items')[0]
//     while (cartItems.hasChildNodes()) {
//         cartItems.removeChild(cartItems.firstChild)
//     }
//     updateCartTotal()
// }

const cartItems = [];

function addToCart(name, price, event) {
    event.preventDefault(); 
    alert("Yes")
    const item = { name, price };
    cartItems.push(item);
    updateCart();
}

function removeFromCart(index) {
    cartItems.splice(index, 1);
    updateCart();
}

function updateCart() {
    const cartBody = document.getElementById('cart-body');
    const cartTotal = document.getElementById('cart-total');

    // Clear cart body
    cartBody.innerHTML = '';

    // Add items to cart body
    for (let i = 0; i < cartItems.length; i++) {
        const item = cartItems[i];

        const cartItemElement = document.createElement('div');
        cartItemElement.classList.add('cart-item');
        cartItemElement.innerHTML = `
      <span>${item.name}</span>
      <span>₦${item.price.toFixed(2)}</span>
      <button onclick="removeFromCart(${i})">Remove</button>
    `;

        cartBody.appendChild(cartItemElement);
    }

    // Calculate total price
    const totalPrice = cartItems.reduce((total, item) => total + item.price, 0);
    cartTotal.textContent = totalPrice.toFixed(2);
}

function checkout() {
    // Perform checkout process
    // You can redirect the user to a checkout page or handle the checkout logic here
    console.log('Checkout');
}