

        document.addEventListener('DOMContentLoaded', function() {
            const sections = document.querySelectorAll('section');
            const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
            const backToTopButton = document.getElementById('backToTop');
            
            // Função para mostrar/ocultar o botão "Voltar ao Topo"
            function toggleBackToTopButton() {
                if (window.pageYOffset > 300) {
                    backToTopButton.classList.add('show');
                } else {
                    backToTopButton.classList.remove('show');
                }
            }
            
            // Função para rolar suavemente para o topo
            function scrollToTop() {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }
            
            // Event listener para o scroll da página
            window.addEventListener('scroll', function() {
                let current = '';
                
                sections.forEach(section => {
                    const sectionTop = section.offsetTop - 100;
                    if (pageYOffset >= sectionTop) {
                        current = section.getAttribute('id');
                    }
                });
                
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + current) {
                        link.classList.add('active');
                    }
                });
                
                // Controlar visibilidade do botão "Voltar ao Topo"
                toggleBackToTopButton();
            });

            // Event listener para o botão "Voltar ao Topo"
            backToTopButton.addEventListener('click', scrollToTop);

            // Validação do formulário de contacto
            const contactForm = document.getElementById('contactForm');
            if (contactForm) {
                contactForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    // Simulação de envio
                    const submitBtn = contactForm.querySelector('.form-submit-btn');
                    const originalText = submitBtn.innerHTML;
                    
                    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status"></span>Enviando...';
                    submitBtn.disabled = true;
                    
                    setTimeout(() => {
                        alert('Mensagem enviada com sucesso! Entraremos em contacto em breve.');
                        contactForm.reset();
                        submitBtn.innerHTML = originalText;
                        submitBtn.disabled = false;
                    }, 2000);
                });
            }
            
            // Dados dos produtos
            const products = [
                {
                    id: 1,
                    name: "Cabo Flexível 2,5mm² 100m",
                    category: "Cabos e Fios",
                    description: "Cabo flexível de cobre estanhado, isolamento em PVC, 2,5mm², 100 metros.",
                    price: "R$ 189,90",
                    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                },
                {
                    id: 2,
                    name: "Interruptor Simples 10A",
                    category: "Dispositivos",
                    description: "Interruptor simples 10A, branco, para embutir, marca Schneider.",
                    price: "R$ 8,90",
                    image: "https://images.unsplash.com/photo-1558618666-fcd25856e883?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                },
                {
                    id: 3,
                    name: "Disjuntor Bipolar 40A",
                    category: "Dispositivos",
                    description: "Disjuntor bipolar 40A, curva C, para quadro de distribuição.",
                    price: "R$ 42,50",
                    image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                },
                {
                    id: 4,
                    name: "Luminária LED Embutir 18W",
                    category: "Iluminação",
                    description: "Luminária LED para embutir, 18W, branco frio, IP44.",
                    price: "R$ 34,90",
                    image: "https://images.unsplash.com/photo-1558618666-fcd25856e883?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                },
                {
                    id: 5,
                    name: "Quadro de Distribuição 12M",
                    category: "Quadros Elétricos",
                    description: "Quadro de distribuição 12 módulos, plástico, branco, com tampa transparente.",
                    price: "R$ 67,80",
                    image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                },
                {
                    id: 6,
                    name: "Fita Isolante 19mm x 20m",
                    category: "Material de Instalação",
                    description: "Fita isolante PVC, 19mm de largura, 20 metros, preta.",
                    price: "R$ 5,90",
                    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                },
                {
                    id: 7,
                    name: "Tomada 2P+T 10A",
                    category: "Dispositivos",
                    description: "Tomada 2P+T 10A, branco, para embutir, com blindagem.",
                    price: "R$ 12,50",
                    image: "https://images.unsplash.com/photo-1558618666-fcd25856e883?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                },
                {
                    id: 8,
                    name: "Cabo Coaxial RG-6 100m",
                    category: "Cabos e Fios",
                    description: "Cabo coaxial RG-6, 100 metros, para TV e antenas.",
                    price: "R$ 149,90",
                    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                },
                {
                    id: 9,
                    name: "Lâmpada LED Bulbo 9W",
                    category: "Iluminação",
                    description: "Lâmpada LED bulbo, 9W, equivalente a 60W incandescente, branco quente.",
                    price: "R$ 14,90",
                    image: "https://images.unsplash.com/photo-1558618666-fcd25856e883?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                },
                {
                    id: 10,
                    name: "Alicate Amperímetro Digital",
                    category: "Ferramentas",
                    description: "Alicate amperímetro digital, true RMS, com função de detecção de tensão.",
                    price: "R$ 289,00",
                    image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                },
                {
                    id: 11,
                    name: "Fio Rígido 1,5mm² 100m",
                    category: "Cabos e Fios",
                    description: "Fio rígido de cobre, 1,5mm², 100 metros, isolamento em PVC.",
                    price: "R$ 89,90",
                    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                },
                {
                    id: 12,
                    name: "Dimmer Rotativo 600W",
                    category: "Dispositivos",
                    description: "Dimmer rotativo para lâmpadas incandescentes e halógenas, 600W.",
                    price: "R$ 38,50",
                    image: "https://images.unsplash.com/photo-1558618666-fcd25856e883?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                }
            ];
            
            // Função para gerar produtos na página
            function renderProducts() {
                const productsGrid = document.getElementById('products-grid');
                productsGrid.innerHTML = '';
                
                products.forEach(product => {
                    const productCard = document.createElement('div');
                    productCard.className = 'col-lg-4 col-md-6';
                    productCard.innerHTML = `
                        <div class="card product-card">
                            <img src="${product.image}" class="card-img-top" alt="${product.name}">
                            <div class="card-body">
                                <div class="product-category">${product.category}</div>
                                <h5 class="card-title">${product.name}</h5>
                                <p class="card-text">${product.description}</p>
                                <div class="card-price">${product.price}</div>
                            </div>
                            <div class="card-footer">
                                <div class="d-flex justify-content-between">
                                    <a href="#" class="btn btn-outline-primary">Detalhes</a>
                                    <a href="#contactos" class="btn btn-custom">Orçamento</a>
                                </div>
                            </div>
                        </div>
                    `;
                    productsGrid.appendChild(productCard);
                });
            }
            
            // Inicializar a página de produtos
            renderProducts();
            
            // Adicionar funcionalidade de busca
            const searchForm = document.querySelector('.search-form');
            if (searchForm) {
                searchForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    const searchTerm = this.querySelector('.search-input').value;
                    alert(`Buscando por: ${searchTerm}`);
                    // Aqui você implementaria a lógica de busca real
                });
            }
        });
