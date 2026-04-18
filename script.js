const products = [
    {
        name: "Attack on Titan",
        price: 499,
        image: "images/aot.jpg"
    },
    {
        name: "Naruto Poster",
        price: 399,
        image: "images/naruto.jpg"
    },
    {
        name: "Demon Slayer",
        price: 450,
        image: "images/demon.jpg"
    },
    {
        name: "Jujutsu Kaisen",
        price: 420,
        image: "images/jjk.jpg"
    }
];

let cartCount = 0;

const grid = document.getElementById("product-grid");

products.forEach((product) => {
    const div = document.createElement("div");
    div.classList.add("product");

    div.innerHTML = `
        <img src="${product.image}">
        <h3>${product.name}</h3>
        <p>₹${product.price}</p>
        <button onclick="addToCart()">Add to Cart</button>
    `;

    grid.appendChild(div);
});

function addToCart() {
    cartCount++;
    document.getElementById("cart-count").innerText = cartCount;
}