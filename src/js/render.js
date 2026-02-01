const productContainer = document.querySelector(".product-container");
export function renderItem(products) {
    productContainer.innerHTML = "";
    products.forEach(product => {
        productContainer.innerHTML += `
            <div class="product">
                <h3>${product.title}</h3>
                <p>${product.price}</p>
                <button data-id="${product.id}">B</button>
            </div>
        `
    });
}