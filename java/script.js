// 1. Məhsulların siyahısı (sadə obyektlər)
const products = [
    {
        id: 1,
        name: "Kişi Ayaqqabısı",
        price: "79 AZN",
        image: "img/kisiayaqqabi.jpg"
    },
    {
        id: 2,
        name: "Qadın Çantası",
        price: "59 AZN",
        image: "img/qadincanta.jpg"
    },
    {
        id: 3,
        name: "Smart Saat",
        price: "120 AZN",
        image: "img/smartsaat.webp"
    },
    {
        id: 4,
        name: "Qulaqlıq",
        price: "35 AZN",
        image: "img/qulaqliq.webp"
    },
    {
        id: 5,
        name: "Gözlük",
        price: "45 AZN",
        image: "img/gozluk.jpg"
    }
];


const slider = document.getElementById('product-slider');


products.forEach(product => {
    const card = document.createElement('div');
    card.classList.add('product-card');
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>${product.price}</p>
        <button class="add-to-cart">Səbətə əlavə et</button>
    `;
    slider.appendChild(card);
});


let cartCount = 0;
const cartCountSpan = document.getElementById('cart-count');

const addToCartButtons = document.querySelectorAll('.add-to-cart');
addToCartButtons.forEach(button => {
    button.addEventListener('click', () => {
        cartCount++;
        cartCountSpan.textContent = cartCount;
    });
});
