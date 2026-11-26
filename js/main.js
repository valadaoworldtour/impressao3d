/* ==========================================
   CURSOR PERSONALIZADO (Apenas em Desktop)
   ========================================== */
function initCustomCursor() {
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    
    // Cancela se for mobile (touch) ou se faltarem as tags
    if (!cursorDot || !cursorOutline || window.matchMedia("(hover: none)").matches) return;

    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;
        
        // Trata erro de animação em navegadores velhos
        try {
            cursorOutline.animate({ left: `${posX}px`, top: `${posY}px` }, { duration: 500, fill: "forwards" });
        } catch(err) {
            cursorOutline.style.left = `${posX}px`;
            cursorOutline.style.top = `${posY}px`;
        }
    });

    const hoverTargets = document.querySelectorAll('.hover-target, button, a, input, select, textarea, model-viewer');
    hoverTargets.forEach(target => {
        target.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
        target.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
}

/* ==========================================
   SISTEMA DE NOTIFICAÇÕES (TOASTS)
   ========================================== */
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = message;
    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('fade-out');
        setTimeout(() => toast.remove(), 400); // Exclui a div após animação de saída
    }, 3000);
}

/* ==========================================
   MENU MOBILE E SCROLL
   ========================================== */
function setupMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if(menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Fecha menu ao clicar em algum link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }
}

/* ==========================================
   RENDERIZAÇÃO DOS PRODUTOS (COM SKELETON)
   ========================================== */
function renderSkeletons() {
    const grid = document.getElementById('catalog-grid');
    if (!grid) return;
    
    // Injeta 3 esqueletos provisórios
    grid.innerHTML = Array(3).fill(`
        <div class="product-card">
            <div class="product-image-container skeleton"></div>
            <div style="height: 20px; width: 50%; margin-bottom: 10px;" class="skeleton"></div>
            <div style="height: 15px; width: 80%; margin-bottom: 20px;" class="skeleton"></div>
            <div style="height: 35px; width: 100%; border-radius: 50px;" class="skeleton"></div>
        </div>
    `).join('');
}

function createProductCard(product) {
    const priceDisplay = product.price > 0 ? `R$ ${product.price.toFixed(2).replace('.', ',')}` : "Consulte";
    
    return `
        <div class="product-card reveal active hover-target">
            <div class="product-image-container">
                <span class="product-category-tag">${product.category}</span>
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <p class="product-code">Cód: ${product.code}</p>
                <h3 class="product-name" style="font-size:1.2rem; margin-bottom:8px;">${product.name}</h3>
                <p class="product-desc" style="font-size: 0.9rem; color: var(--text-light); margin-bottom:1.5rem;">${product.description}</p>
                <div class="product-bottom" style="margin-top:auto; display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-weight:800; color:var(--text-main); font-size:1.3rem;">${priceDisplay}</span>
                    <button onclick="buyProduct('${product.id}')" class="btn btn-whatsapp-small hover-target" style="padding: 8px 18px; border-radius: 50px; border:none; cursor:pointer;">Comprar</button>
                </div>
            </div>
        </div>
    `;
}

// A variável 'products' vem do seu arquivo 'products.js'
function renderCatalog(filteredProducts = products) {
    const grid = document.getElementById('catalog-grid');
    if (!grid) return;
    
    if (filteredProducts.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align:center; padding: 2rem; color: var(--text-light);">Nenhum produto encontrado para sua busca.</p>';
        return;
    }
    
    grid.innerHTML = filteredProducts.map(createProductCard).join('');
    
    // Reaplica eventos de cursor sobre os novos botões criados
    initCustomCursor(); 
}

function simulateLoadingAndRender() {
    renderSkeletons();
    
    // Simula 0.8s de carregamento para exibir a tecnologia do esqueleto
    setTimeout(() => {
        renderCatalog();
    }, 800);
}

/* ==========================================
   SISTEMA DE BUSCA E FILTROS
   ========================================== */
function setupFilters() {
    const searchInput = document.getElementById('search-input');
    const filterSelect = document.getElementById('category-filter');

    if(!searchInput || !filterSelect) return;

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

    searchInput.addEventListener('input', applyFilters);
    filterSelect.addEventListener('change', applyFilters);
}

/* ==========================================
   FORMULÁRIO, WHATSAPP E VALIDAÇÕES
   ========================================== */
// A variável 'config' vem do seu arquivo 'config.js'
function getWhatsappLink(message) {
    return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

// Exposto no escopo global para que o onclick= do HTML funcione
window.buyProduct = function(productId) {
    const p = products.find(p => p.id === productId);
    if (!p) return;
    
    const priceText = p.price > 0 ? `por R$ ${p.price.toFixed(2).replace('.', ',')}` : "sem preço fixado";
    const msg = `Olá! Gostaria de confirmar a disponibilidade do produto *${p.name}* (Cód: ${p.code}), ${priceText}.`;
    
    window.open(getWhatsappLink(msg), '_blank');
}

function setupFormValidation() {
    // 1. Validação Visual em Tempo Real (Mostra o ícone de Check verde)
    const inputs = document.querySelectorAll('#custom-order-form input[type="text"], #custom-order-form input[type="number"]');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            if (input.value.trim().length > 2) input.classList.add('valid');
            else input.classList.remove('valid');
        });
    });

    // 2. Comportamento do Slider de Tamanho
    const sizeSlider = document.getElementById('form-size');
    const sizeLabel = document.getElementById('size-label');
    if(sizeSlider && sizeLabel) {
        sizeSlider.addEventListener('input', (e) => {
            const val = e.target.value;
            if(val == 1) sizeLabel.innerText = "Pequeno (~5cm)";
            else if(val == 2) sizeLabel.innerText = "Médio (~15cm)";
            else sizeLabel.innerText = "Grande (+25cm)";
        });
    }

    // 3. Validação Final antes de abrir o WPP
    const form = document.getElementById('custom-order-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('form-name').value;
            const item = document.getElementById('form-item').value;
            const size = document.getElementById('size-label').innerText;
            const material = document.getElementById('form-material').value;
            const color = document.getElementById('form-color').value || "Não definida";
            const qtd = document.getElementById('form-qtd').value;
            const obs = document.getElementById('form-obs').value || "Nenhuma";
            
            if(!name || !item) {
                showToast("Faltou preencher algumas informações! 💡", "error");
                return;
            }

            showToast("Gerando orçamento no WhatsApp... 🚀", "success");
            
            const msg = `*Orçamento: Projeto Customizado*\n\n*Nome:* ${name}\n*Ideia:* ${item}\n*Tamanho:* ${size}\n*Material:* ${material}\n*Cor:* ${color}\n*Quantidade:* ${qtd}\n*Detalhes:* ${obs}`;
            
            setTimeout(() => {
                window.open(getWhatsappLink(msg), '_blank');
            }, 1200);
        });
    }
}

/* ==========================================
   MOTOR DE ANIMAÇÃO (SCROLL REVEAL)
   ========================================== */
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Anima apenas 1 vez ao aparecer na tela
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
    
    reveals.forEach(r => observer.observe(r));
}

/* ==========================================
   INICIALIZAÇÃO DO SITE
   ========================================== */
document.addEventListener('DOMContentLoaded', () => {
    initCustomCursor();
    setupMobileMenu();
    setupFilters();
    setupFormValidation();
    initScrollReveal();
    
    // Inicia a renderização dos produtos (usa os dados do products.js)
    simulateLoadingAndRender(); 
});