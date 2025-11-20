

const products = [
    {
        id: 1,
        title: "SOllie Glow Corporal 60ml",
        price: 174.99,
        discount: 15,
        image: "img/img2.glowcorporal-removebg-preview.png"
    },
    {
        id: 2,
        title: "Ollie Finalizador Facial FPS 30 - Pó Translúcido 5g",
        price: 169.90,
        discount: 20,
        image: "img/img5.kit.po-removebg-preview.png"
    },
    {
        id: 3,
        title: "Hidratante Labial com FPS 50",
        price: 63.90,
        discount: 10,
        image: "img/img6.protetorbastao-removebg-preview.png"
    },
    {
        id: 4,
        title: "Kit Make Prática",
        price: 199.99,
        discount: 25,
        image: "img/img4.kit.base.po-removebg-preview.png"
    },
    {
        id: 5,
        title: "Bastão 3 Em 1 Ollie Fps95 Cor Terracota 4,5g",
        price: 134.90,
        discount: 30,
        image: "img/img3.Blush.Batom.e.Sombra.Ollie.Cora-removebg-preview.png"
    },
    {
        id: 6,
        title: "Glow Hidratante Facial Ollie FPS 50 Bronze 30ml",
        price: 128.79,
        discount: 18,
        image: "img/hidratantefacial-removebg-preview.png"
    },
];

function formatPrice(price) {
    return price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}


function createProductCard(product) {

    return `
             <div class="product-card">
                    <img src="${product.image}" alt="${product.title}" class="product-image">
                    <h3 class="product-title">${product.title}</h3>
                    <div class="product-price">${formatPrice(product.price)}</div>
                    <div class="product-discount">${product.discount}% OFF</div>
                </div>
    `
}

function renderProduct(products) {
    const grid = document.getElementById('productsGrid')

    grid.innerHTML = products.map(createProductCard).join('')


}

function searchProducts(){
   const searchInput = document.getElementById('searchInput').value.toLowerCase()

   const filteredProducts = products.filter(product => product.title.toLowerCase().includes(searchInput))

    renderProduct(filteredProducts)
}



document.addEventListener('DOMContentLoaded', () => {
    renderProduct(products)

    document.getElementById('searchBtn').addEventListener('click', searchProducts)
    
})