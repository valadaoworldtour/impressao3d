// ==========================================
// FUNÇÕES DE INTEGRAÇÃO COM WHATSAPP
// ==========================================
function getWhatsappLink(message) {
    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/${config.whatsappNumber}?text=${encodedMessage}`;
}

function buyProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    let priceText = product.price > 0 ? `anunciado por R$ ${product.price.toFixed(2).replace('.', ',')}` : "sem preço fixado";
    const message = `Olá! Tenho interesse em comprar o produto *${product.name}* (Código: ${product.code}), ${priceText}. Vi o produto no site e gostaria de confirmar a disponibilidade e o prazo de entrega.`;
    
    window.open(getWhatsappLink(message), '_blank', 'noopener,noreferrer');
}

// ==========================================
// RENDERIZAÇÃO DE PRODUTOS
// ==========================================
function createProductCard(product) {
    const priceDisplay = product.price > 0 ? `R$ ${product.price.toFixed(2).replace('.', ',')}` : "Consulte";
    
    return `
        <div class="product-card reveal">
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='https://placehold.co/400x400/fcfcfd/7e22ce?text=Sem+Foto'">
                <span class="product-category-tag">${product.category}</span>
            </div>
            <div class="product-info">
                <p class="product-code">Cód: ${product.code}</p>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-desc">${product.description}</p>
                <div class="product-bottom">
                    <span class="product-price">${priceDisplay}</span>
                    <button onclick="buyProduct('${product.id}')" class="btn btn-whatsapp-small">
                        Comprar
                    </button>
                </div>
            </div>
        </div>
    `;
}

function renderCatalog(filteredProducts = products) {
    const grid = document.getElementById('catalog-grid');
    if (!grid) return;
    
    if (filteredProducts.length === 0) {
        grid.innerHTML = '<p class="no-results" style="grid-column: 1/-1; text-align:center; padding: 2rem; font-weight: 600;">Nenhum produto encontrado.</p>';
        return;
    }
    grid.innerHTML = filteredProducts.map(createProductCard).join('');
    
    // Reaplica os efeitos visuais nos novos cartões renderizados
    initScrollReveal();
}

function renderFeatured() {
    const grid = document.getElementById('featured-grid');
    if (!grid) return;
    const featured = products.filter(p => p.featured && p.available);
    grid.innerHTML = featured.map(createProductCard).join('');
}

// ==========================================
// FILTROS E BUSCA
// ==========================================
function setupFilters() {
    const searchInput = document.getElementById('search-input');
    const filterSelect = document.getElementById('category-filter');

    function applyFilters() {
        const term = searchInput.value.toLowerCase();
        const category = filterSelect.value;

        const filtered = products.filter(p => {
            const matchName = p.name.toLowerCase().includes(term) || p.code.toLowerCase().includes(term);
            const matchCategory = category === 'all' || p.category === category;
            return matchName && matchCategory && p.available;
        });
        renderCatalog(filtered);
    }

    if (searchInput) searchInput.addEventListener('input', applyFilters);
    if (filterSelect) filterSelect.addEventListener('change', applyFilters);
}

// ==========================================
// FORMULÁRIO DE ORÇAMENTO
// ==========================================
function setupCustomOrderForm() {
    const form = document.getElementById('custom-order-form');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('form-name').value;
        const item = document.getElementById('form-item').value;
        const dimensions = document.getElementById('form-dimensions').value;
        const material = document.getElementById('form-material').value;
        const color = document.getElementById('form-color').value;
        const quantity = document.getElementById('form-qtd').value;
        const finish = document.getElementById('form-finish').value;
        const obs = document.getElementById('form-obs').value;

        const message = `*Orçamento de Peça Personalizada*\n\n` +
                        `*Nome:* ${name}\n` +
                        `*Peça/Ideia:* ${item}\n` +
                        `*Medidas aproximadas:* ${dimensions}\n` +
                        `*Material:* ${material}\n` +
                        `*Cor:* ${color}\n` +
                        `*Quantidade:* ${quantity}\n` +
                        `*Acabamento:* ${finish}\n` +
                        `*Observações:* ${obs || 'Nenhuma'}\n\n` +
                        `Gostaria de prosseguir com este orçamento. (Imagens e modelos 3D enviarei a seguir).`;

        window.open(getWhatsappLink(message), '_blank', 'noopener,noreferrer');
    });
}

// ==========================================
// MOTOR DE ANIMAÇÕES 2026 (SCROLL REVEAL)
// ==========================================
function initScrollReveal() {
    // Seleciona elementos estáticos que queremos animar (títulos, passos, formulário, etc)
    const staticElements = document.querySelectorAll('.section-title, .step-card, .form-grid');
    staticElements.forEach(el => el.classList.add('reveal'));

    // Seleciona todos os elementos com a classe .reveal
    const reveals = document.querySelectorAll('.reveal');

    // Opções do observador (Dispara quando 10% do elemento entra na tela)
    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Adiciona um pequeno atraso em cascata para grids
                setTimeout(() => {
                    entry.target.classList.add('active');
                }, index * 100); // 100ms de delay entre cada cartão
                
                observer.unobserve(entry.target); // Para de observar após animar 1x
            }
        });
    }, revealOptions);

    reveals.forEach(reveal => {
        revealOnScroll.observe(reveal);
    });
}

// ==========================================
// INICIALIZAÇÃO
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    renderFeatured();
    renderCatalog();
    setupFilters();
    setupCustomOrderForm();
    
    // Inicia os efeitos visuais
    setTimeout(initScrollReveal, 100);

    // Menu Mobile Moderno
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if(menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Fechar menu ao clicar e rolar suave
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }
});