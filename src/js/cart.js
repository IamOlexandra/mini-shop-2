let cart = [];
export function initCart(products) {
    const productContainer = document.querySelector(".product-container");
    productContainer.addEventListener("click", event => {
        if(event.target.tagName !== "BUTTON") {return}
        const id = Number(event.target.dataset.id);
        console.log(event.target);
        cart.push(products.find(product => product.id === id));
        console.log(cart);
    });
}