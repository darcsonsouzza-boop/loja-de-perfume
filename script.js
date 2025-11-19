// Array de nomes de perfumes e descrições
const perfumes = [
    { name: "Midnight Rose", description: "Rosa e almíscar sensual" },
    { name: "Ocean Breeze", description: "Fresco e aquático" },
    { name: "Golden Seduction", description: "Dourado e amadeirado" },
    { name: "Lavender Dreams", description: "Lavanda relaxante" },
    { name: "Cherry Blossom", description: "Floral suave e delicado" },
    { name: "Amber Nights", description: "Âmbar quente e envolvente" },
    { name: "Citrus Sunrise", description: "Cítrico energizante" },
    { name: "Vanilla Elegance", description: "Baunilha sofisticada" },
    { name: "Jasmine Grace", description: "Jasmim fino e elegante" },
    { name: "Forest Woods", description: "Madeira e verde refrescante" },
    { name: "Spice Passion", description: "Especiado e apaixonante" },
    { name: "White Musk", description: "Almíscar branco delicado" },
    { name: "Tropical Escape", description: "Frutal exótico" },
    { name: "Rose Garden", description: "Rosas nobres e premiadas" },
    { name: "Sandalwood Zen", description: "Sândalo meditativo" },
    { name: "Crystal Romance", description: "Cristalino e romântico" }
];

// URLs de imagens aleatórias da internet
const imageUrls = [
    "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1528148343865-fbe9f406f44e?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1595859375762-6f4ee5c583c8?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1584622614437-a6ceef3c22d6?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1610525006489-5e2fd14caa9a?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1587854692152-cbe660dbde96?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1618409941216-3fb5b14a0a57?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1594947446275-c1c27b645b39?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1506755855726-415aa64c4949?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1595859375944-9e1c5fc6d1d1?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1590080876-eb1852b7e4ba?w=400&h=400&fit=crop"
];

// Gerar produtos aleatoriamente
function generateProducts() {
    const productsGrid = document.getElementById('productsGrid');
    
    perfumes.forEach((perfume, index) => {
        const price = (Math.random() * 150 + 50).toFixed(2); // Preço entre 50 e 200
        const imageUrl = imageUrls[index % imageUrls.length];
        
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${imageUrl}" alt="${perfume.name}" class="product-image">
            <div class="product-info">
                <div class="product-name">${perfume.name}</div>
                <div class="product-description">${perfume.description}</div>
                <div class="product-price">R$ ${price}</div>
                <button class="add-to-cart">Adicionar ao Carrinho</button>
            </div>
        `;
        
        productCard.querySelector('.add-to-cart').addEventListener('click', () => {
            alert(`${perfume.name} adicionado ao carrinho!`);
        });
        
        productsGrid.appendChild(productCard);
    });
}

// Inicializar produtos quando a página carregar
window.addEventListener('load', generateProducts);

// Scroll suave para links de navegação
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
