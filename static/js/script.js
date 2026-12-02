
// Select all Add to Cart buttons
let cart = [];

let addCartButtons = document.querySelectorAll(".add-cart-btn");

addCartButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let productCard = button.closest(".product-card");

        let productName = productCard.querySelector("h3").innerText;
        let productPrice = productCard.querySelector(".product-bottom span").innerText;

        let product = {
            name: productName,
            price: productPrice
        };

        cart.push(product);

        alert(productName + " added to cart!");

        console.log(cart);

    });

});


// Buy Now Buttons
let buyNowButtons = document.querySelectorAll(".buy-now-btn");

buyNowButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let productCard = button.closest(".product-card");

        let productName = productCard.querySelector("h3").innerText;
        let productPrice = productCard.querySelector(".product-bottom span").innerText;

        alert(
            "You selected: " + productName +
            "\nPrice: " + productPrice +
            "\nThank you for choosing Crumbelle!"
        );

    });

});
