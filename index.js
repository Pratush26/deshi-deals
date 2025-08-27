//some utility
let cartContainer = document.getElementById("cart-container")
let coupon = null;
let clearCart = function () {
    cartContainer.innerHTML = '';
    document.getElementById("total-price").innerText = '';
}
let purchase = function () {
    alert(`Your order of ${document.getElementById("total-price").innerText} TK is successfully submitted`)
    clearCart()
}

// event handlers
document.querySelector("aside form>button").addEventListener("click", (e) => {
    e.preventDefault();
    if (document.querySelector("aside form>input").value.length == 6) {
        let cartPrice = null;
        cartContainer.querySelectorAll("h6").forEach(m => {
            cartPrice += parseInt(m.innerText) || 0;
        });
        document.getElementById("total-price").innerText = parseInt(cartPrice * (1 - 0.1));
    }
})

document.querySelectorAll("#product-box button").forEach(btn => {
    btn.addEventListener("click", (e) => {
        let product = e.target.parentElement;
        if (product.querySelector("small").innerText > 0) {
            console.log(product.querySelector("img").src)
            let newCart = document.createElement("div");
            newCart.innerHTML = `
        <div class="bg-gray-200 rounded-xl flex justify-between p-4">
        <img src="${product.querySelector("img").src}" alt="" class="w-10" />
        <div class="flex flex-col items-end justify-end">
        <h4 class="font-bold">${product.querySelector("h2").innerText}</h4>
        <h6>${product.querySelector("span").innerText} Tk</h6>
        </div>
        </div>
        `;

            cartContainer.append(newCart);
            product.querySelector("small").innerText = parseInt(product.querySelector("small").innerText) - 1;
            let cartPrice = null;
            cartContainer.querySelectorAll("h6").forEach(m => {
                cartPrice += parseInt(m.innerText) || 0;
            });
            document.getElementById("total-price").innerText = cartPrice;
        } else alert("The product's stock is limited")
    })
})