// ==================== 1. BASE DE DATOS DE PRODUCTOS REALES ====================
        const productsDatabase = [
            // MUJER (category: 'women')
            {
                id: 101,
                name: "Vestido Floral de Verano Fresco y Elegante",
                price: 850.00,
                category: "women",
                subcategory: "clothes",
                tag: "Vestidos",
                image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=500&fit=crop",
                colors: ['Rojo', 'Azul', 'Blanco'],
                sizes: ['S', 'M', 'L'],
                description: "Vestido floral perfecto para el verano, cómodo y elegante. Hecho de tela transpirable.",
                rating: 4.5,
                reviews: 128,
                seller: "ModaFemenina RD",
                shipping: "Envío gratis",
                stock: 15
            },
            {
                id: 102,
                name: "Sandalias de Playa Cómodas",
                price: 650.50,
                category: "women",
                subcategory: "shoes",
                tag: "Sandalias",
                image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=500&fit=crop",
                colors: ['Negro', 'Beige'],
                sizes: ['36', '37', '38'],
                description: "Sandalias cómodas para la playa o el día a día. Suela antideslizante.",
                rating: 4.2,
                reviews: 89,
                seller: "Calzados Caribe",
                shipping: "Envío gratis",
                stock: 22
            },
            // HOMBRE (category: 'men')
            {
                id: 201,
                name: "Camiseta Deportiva Básica",
                price: 450.00,
                category: "men",
                subcategory: "clothes",
                tag: "Camisas",
                image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=400&h=500&fit=crop",
                colors: ['Gris', 'Negro', 'Azul'],
                sizes: ['M', 'L', 'XXL'],
                description: "Camiseta deportiva de alta calidad, perfecta para entrenamientos.",
                rating: 4.7,
                reviews: 203,
                seller: "DeportesMax",
                shipping: "Envío gratis",
                stock: 35
            },
            {
                id: 202,
                name: "Zapatillas Urbanas Casuales",
                price: 1200.00,
                category: "men",
                subcategory: "shoes",
                tag: "Deportivos",
                image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop",
                colors: ['Blanco', 'Negro'],
                sizes: ['40', '42', '44'],
                description: "Zapatillas urbanas con estilo moderno y cómodo para el día a día.",
                rating: 4.4,
                reviews: 156,
                seller: "UrbanStyle",
                shipping: "Envío gratis",
                stock: 18
            },
            // NIÑOS (category: 'kids')
            {
                id: 301,
                name: "Conjunto Escolar Niño",
                price: 950.00,
                category: "kids",
                subcategory: "clothes",
                tag: "Conjuntos",
                image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&h=500&fit=crop",
                colors: ['Azul', 'Blanco'],
                sizes: ['4', '6', '8'],
                description: "Conjunto escolar completo para niño, resistente y cómodo.",
                rating: 4.8,
                reviews: 67,
                seller: "KidsFashion",
                shipping: "Envío gratis",
                stock: 12
            },
            {
                id: 302,
                name: "Juguete Educativo Madera",
                price: 550.00,
                category: "kids",
                subcategory: "toys",
                tag: "Educativos",
                image: "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400&h=500&fit=crop",
                colors: ['Multicolor'],
                sizes: ['Única'],
                description: "Juguete educativo de madera para desarrollar habilidades motoras.",
                rating: 4.9,
                reviews: 45,
                seller: "JuguetesEduca",
                shipping: "Envío gratis",
                stock: 30
            },
            // DEPORTES (category: 'sports')
            {
                id: 401,
                name: "Mancuernas de 5LB",
                price: 1500.00,
                category: "sports",
                subcategory: "equipment",
                tag: "Pesas",
                image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=500&fit=crop",
                colors: ['Negro'],
                sizes: ['5LB'],
                description: "Mancuernas de 5LB para entrenamiento en casa o gimnasio.",
                rating: 4.6,
                reviews: 98,
                seller: "FitnessPro",
                shipping: "Envío gratis",
                stock: 25
            },
            {
                id: 402,
                name: "Leggins Yoga Flex",
                price: 750.00,
                category: "sports",
                subcategory: "clothes",
                tag: "Leggins",
                image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=500&fit=crop",
                colors: ['Rosa', 'Negro'],
                sizes: ['S', 'M'],
                description: "Leggins de yoga con máxima flexibilidad y comodidad.",
                rating: 4.3,
                reviews: 112,
                seller: "YogaLife",
                shipping: "Envío gratis",
                stock: 28
            },
            // PRODUCTOS ADICIONALES PARA EL FILTRO "TODO"
            {
                id: 501,
                name: "Smartwatch Deportivo",
                price: 2200.00,
                category: "electronics",
                subcategory: "wearables",
                tag: "Relojes",
                image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=500&fit=crop",
                colors: ['Negro', 'Azul'],
                sizes: ['Única'],
                description: "Smartwatch con monitor de actividad, GPS y resistencia al agua.",
                rating: 4.5,
                reviews: 189,
                seller: "TechStore",
                shipping: "Envío gratis",
                stock: 15
            },
            {
                id: 502,
                name: "Mochila Impermeable",
                price: 890.00,
                category: "accessories",
                subcategory: "bags",
                tag: "Mochilas",
                image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=500&fit=crop",
                colors: ['Negro', 'Azul', 'Verde'],
                sizes: ['Mediana'],
                description: "Mochila impermeable con múltiples compartimentos y diseño ergonómico.",
                rating: 4.7,
                reviews: 76,
                seller: "OutdoorGear",
                shipping: "Envío gratis",
                stock: 20
            }
        ];

        // ==================== DATOS ORIGINALES DEL SISTEMA DE FILTROS ====================
        const filterData = {
            all: {
                l2: [
                    { id: 'all', label: 'Todos', img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=100&h=100&fit=crop' },
                    { id: 'women', label: 'Mujer', img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=100&h=100&fit=crop' },
                    { id: 'men', label: 'Hombre', img: 'https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=100&h=100&fit=crop' },
                    { id: 'kids', label: 'Niños', img: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=100&h=100&fit=crop' },
                    { id: 'sports', label: 'Deportivo', img: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=100&h=100&fit=crop' },
                    { id: 'wholesale', label: 'Al por mayor', img: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop' }
                ],
                l3: {
                    all: ['Todos', 'Más vendidos', 'Ofertas', 'Nuevos', 'Mejor valorados']
                }
            },
            women: {
                l2: [
                    { id: 'all', label: 'Todos', img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=100&h=100&fit=crop' },
                    { id: 'clothes', label: 'Ropa', img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=100&h=100&fit=crop' },
                    { id: 'shoes', label: 'Calzado', img: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=100&h=100&fit=crop' },
                    { id: 'jewelry', label: 'Joyería', img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=100&h=100&fit=crop' },
                    { id: 'bags', label: 'Bolsos', img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=100&h=100&fit=crop' },
                    { id: 'underwear', label: 'Ropa interior', img: 'https://images.unsplash.com/photo-1571513800374-df1bbe650e56?w=100&h=100&fit=crop' }
                ],
                l3: {
                    clothes: ['Todos', 'Vestidos', 'Blusas', 'Pantalones', 'Faldas', 'Abrigos'],
                    shoes: ['Todos', 'Tacones', 'Deportivos', 'Sandalias', 'Botas'],
                    jewelry: ['Todos', 'Collares', 'Aretes', 'Pulseras', 'Anillos'],
                    bags: ['Todos', 'Carteras', 'Mochilas', 'Bolsos de mano']
                }
            },
            men: {
                l2: [
                    { id: 'all', label: 'Todos', img: 'https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=100&h=100&fit=crop' },
                    { id: 'clothes', label: 'Ropa', img: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=100&h=100&fit=crop' },
                    { id: 'shoes', label: 'Calzado', img: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=100&h=100&fit=crop' },
                    { id: 'accessories', label: 'Accesorios', img: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=100&h=100&fit=crop' },
                    { id: 'watches', label: 'Relojes', img: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=100&h=100&fit=crop' }
                ],
                l3: {
                    clothes: ['Todos', 'Camisas', 'Pantalones', 'Chaquetas', 'Trajes', 'Polos'],
                    shoes: ['Todos', 'Deportivos', 'Formales', 'Botas', 'Sandalias'],
                    accessories: ['Todos', 'Cinturones', 'Corbatas', 'Gorras', 'Bufandas']
                }
            },
            kids: {
                l2: [
                    { id: 'all', label: 'Todos', img: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=100&h=100&fit=crop' },
                    { id: 'clothes', label: 'Ropa', img: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=100&h=100&fit=crop' },
                    { id: 'shoes', label: 'Calzado', img: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=100&h=100&fit=crop' },
                    { id: 'toys', label: 'Juguetes', img: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=100&h=100&fit=crop' },
                    { id: 'school', label: 'Escolar', img: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=100&h=100&fit=crop' }
                ],
                l3: {
                    clothes: ['Todos', 'Niñas', 'Niños', 'Bebés', 'Conjuntos'],
                    shoes: ['Todos', 'Deportivos', 'Escolares', 'Sandalias'],
                    toys: ['Todos', 'Educativos', 'Peluches', 'Juegos de mesa']
                }
            },
            sports: {
                l2: [
                    { id: 'all', label: 'Todos', img: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=100&h=100&fit=crop' },
                    { id: 'clothes', label: 'Ropa deportiva', img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop' },
                    { id: 'shoes', label: 'Calzado', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop' },
                    { id: 'equipment', label: 'Equipamiento', img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=100&h=100&fit=crop' }
                ],
                l3: {
                    clothes: ['Todos', 'Camisetas', 'Shorts', 'Leggins', 'Chaquetas'],
                    equipment: ['Todos', 'Pesas', 'Yoga', 'Cardio', 'Accesorios']
                }
            },
            // RESTAURADO COMO ESTABA ANTES (sin heredar subfiltros)
            wholesale: {
                l2: [
                    { id: 'all', label: 'Todos', img: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop' }
                ],
                l3: {
                    all: ['Todos', 'Precio por mayor', 'Descuentos por volumen']
                }
            },
            dozen: {
                l2: [
                    { id: 'all', label: 'Todos', img: 'https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?w=100&h=100&fit=crop' }
                ],
                l3: {
                    all: ['Todos', 'Docena completa', 'Media docena']
                }
            },
            detail: {
                l2: [
                    { id: 'all', label: 'Todos', img: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=100&h=100&fit=crop' }
                ],
                l3: {
                    all: ['Todos', 'Unidad', 'Pares']
                }
            },
            sets: {
                l2: [
                    { id: 'all', label: 'Todos', img: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=100&h=100&fit=crop' }
                ],
                l3: {
                    all: ['Todos', 'Conjuntos completos', 'Combinaciones']
                }
            }
        };

        const l1Categories = [
            { id: 'all', label: 'Todos' },
            { id: 'wholesale', label: 'Al por mayor' },
            { id: 'women', label: 'Mujer' },
            { id: 'men', label: 'Hombre' },
            { id: 'kids', label: 'Niños' },
            { id: 'sports', label: 'Deportivo' },
            { id: 'dozen', label: 'Por docena' },
            { id: 'detail', label: 'Por detalle' },
            { id: 'sets', label: 'Conjunto' }
        ];

        // ==================== ESTADO ====================
        let state = {
            l1: 'all',
            l2: 'all',
            l3: ''
        };
        
        // Estado del Modal
        let modalState = {
            product: null,
            color: null,
            size: null,
            qty: 1
        };

        let cartCount = 0;
        let cartItems = [];
        
        // Variables para paginación (Ver más)
        let visibleProducts = 0;
        const productsPerPage = 10;
        let currentFilteredProducts = [];

        // ==================== REFERENCIAS DOM ====================
        const els = {
            activeFilters: document.getElementById('activeFilters'),
            categoriesWrapper: document.getElementById('categoriesWrapper'),
            megaMenu: document.getElementById('megaMenu'),
            level1Filters: document.getElementById('level1Filters'),
            level2Filters: document.getElementById('level2Filters'),
            level3Filters: document.getElementById('level3Filters'),
            menuL1: document.getElementById('menu-l1-list'),
            menuL2: document.getElementById('menu-l2-grid'),
            locationModal: document.getElementById('locationModal'),
            registerModal: document.getElementById('registerModal'),
            cartModal: document.getElementById('cartModal'),
            cartModalBody: document.getElementById('cartModalBody'),
            cartTotalAmount: document.getElementById('cartTotalAmount'),
            cartErrorMessage: document.getElementById('cartErrorMessage'),
            cartErrorText: document.getElementById('cartErrorText'),
            productsGrid: document.getElementById('products-grid'),
            loadMoreContainer: document.getElementById('loadMoreContainer'),
            productModalOverlay: document.getElementById('productModalOverlay'),
            productModalContent: document.getElementById('productModalContent'),
            modalMainImage: document.getElementById('modalMainImage'),
            modalTitle: document.getElementById('modalTitle'),
            modalPrice: document.getElementById('modalPrice'),
            colorContainer: document.getElementById('colorContainer'),
            sizeContainer: document.getElementById('sizeContainer'),
            modalInputQty: document.getElementById('modalInputQty'),
            toast: document.getElementById('toastNotification'),
            globalCartCount: document.getElementById('globalCartCount')
        };

        // ==================== FUNCIONES MODAL UBICACIÓN ====================
        function openModal() {
            els.locationModal.classList.add('open');
            closeMenu();
        }

        function closeModal() {
            els.locationModal.classList.remove('open');
        }

        els.locationModal.addEventListener('click', (e) => {
            if (e.target === els.locationModal) closeModal();
        });

        // ==================== NUEVAS FUNCIONES MODAL MAPA ====================
        function openMapModal() {
            document.getElementById('mapModal').classList.add('open');
        }

        function closeMapModal() {
            document.getElementById('mapModal').classList.remove('open');
        }

        document.getElementById('mapModal').addEventListener('click', (e) => {
            if (e.target === document.getElementById('mapModal')) closeMapModal();
        });

        // ==================== FUNCIONES MODAL REGISTRO ====================
        function openRegisterModal() {
            els.registerModal.classList.add('open');
        }

        function closeRegisterModal() {
            els.registerModal.classList.remove('open');
        }

        function registerUser() {
            const name = document.getElementById('registerName').value;
            const email = document.getElementById('registerEmail').value;
            const password = document.getElementById('registerPassword').value;
            const confirmPassword = document.getElementById('registerConfirmPassword').value;
            
            if (!name || !email || !password || !confirmPassword) {
                alert('Por favor, completa todos los campos');
                return;
            }
            
            if (password !== confirmPassword) {
                alert('Las contraseñas no coinciden');
                return;
            }
            
            setTimeout(() => {
                closeRegisterModal();
                alert('¡Registro completado! Esta es solo una demostración. En una aplicación real, tu cuenta se habría creado correctamente.');
            }, 1000);
        }

        els.registerModal.addEventListener('click', (e) => {
            if (e.target === els.registerModal) closeRegisterModal();
        });

        // ==================== FUNCIONES MODAL CARRITO ====================
        function openCartModal() {
            // Ocultar mensaje de error al abrir
            els.cartErrorMessage.classList.add('hidden');
            renderCartItems();
            els.cartModal.classList.add('open');
        }

        function closeCartModal() {
            els.cartModal.classList.remove('open');
        }

        function renderCartItems() {
            if (cartItems.length === 0) {
                els.cartModalBody.innerHTML = `
                    <div class="cart-empty text-center p-8 text-gray-500">
                        <i data-lucide="shopping-cart" width="48" style="margin: 0 auto 1rem; display: block; color: #ccc;"></i>
                        <p>Tu carrito está vacío</p>
                    </div>
                `;
                els.cartTotalAmount.textContent = '0.00';
                lucide.createIcons();
                return;
            }

            let total = 0;
            els.cartModalBody.innerHTML = cartItems.map(item => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;
                
                return `
                    <div class="cart-item flex items-center py-4 border-b border-gray-200 gap-4">
                        <img src="${item.image}" alt="${item.name}" class="cart-item-image w-20 h-20 object-cover rounded-lg flex-shrink-0">
                        <div class="cart-item-details flex-grow">
                            <div class="cart-item-name font-semibold mb-1">${item.name}</div>
                            <div class="cart-item-price text-temu-orange font-bold mb-2">DOP$ ${item.price.toLocaleString('es-DO', {minimumFractionDigits: 2})}</div>
                            <div class="cart-item-actions flex items-center gap-2">
                                <div class="cart-item-qty flex items-center border border-gray-300 rounded overflow-hidden">
                                    <button class="cart-qty-btn bg-gray-100 border-none w-8 h-8 flex items-center justify-center cursor-pointer" onclick="updateCartItemQty(${item.id}, -1)">-</button>
                                    <input type="text" class="cart-qty-input w-10 h-8 border-none text-center font-medium bg-white" value="${item.quantity}" readonly>
                                    <button class="cart-qty-btn bg-gray-100 border-none w-8 h-8 flex items-center justify-center cursor-pointer" onclick="updateCartItemQty(${item.id}, 1)">+</button>
                                </div>
                                <button class="cart-remove-btn bg-none border-none text-red-600 cursor-pointer p-1 rounded hover:bg-red-50" onclick="removeFromCart(${item.id})">
                                    <i data-lucide="trash-2" width="16"></i>
                                </button>
                            </div>
                        </div>
                        <div class="cart-item-total font-bold text-temu-orange">
                            DOP$ ${itemTotal.toLocaleString('es-DO', {minimumFractionDigits: 2})}
                        </div>
                    </div>
                `;
            }).join('');

            els.cartTotalAmount.textContent = total.toLocaleString('es-DO', {minimumFractionDigits: 2});
            lucide.createIcons();
        }

        function updateCartItemQty(productId, change) {
            const item = cartItems.find(item => item.id === productId);
            if (!item) return;

            item.quantity += change;
            
            if (item.quantity < 1) {
                removeFromCart(productId);
                return;
            }

            // Actualizar contador global
            cartCount += change;
            els.globalCartCount.textContent = cartCount;
            
            renderCartItems();
        }

        function removeFromCart(productId) {
            const itemIndex = cartItems.findIndex(item => item.id === productId);
            if (itemIndex === -1) return;

            const item = cartItems[itemIndex];
            cartCount -= item.quantity;
            els.globalCartCount.textContent = cartCount;
            
            cartItems.splice(itemIndex, 1);
            renderCartItems();
        }

        // [MEJORA IMPORTANTE]: Lógica de compra por mayor/docena mejorada
        function checkout() {
            if (cartItems.length === 0) {
                alert('Tu carrito está vacío');
                return;
            }

            // Verificar si estamos en modo mayorista/docena
            const isWholesaleMode = state.l1 === 'wholesale' || state.l1 === 'dozen';
            
            if (isWholesaleMode) {
                // CONTAR PRODUCTOS ÚNICOS, NO UNIDADES TOTALES
                // Para mayorista/docena, necesitan 12+ unidades del MISMO producto (mismo ID)
                // Pueden ser diferentes colores/tallas del mismo producto
                
                const productQuantities = {};
                
                // Agrupar por ID de producto
                cartItems.forEach(item => {
                    if (!productQuantities[item.id]) {
                        productQuantities[item.id] = 0;
                    }
                    productQuantities[item.id] += item.quantity;
                });
                
                // Verificar si algún producto alcanza las 12 unidades
                const hasEnoughForWholesale = Object.values(productQuantities).some(qty => qty >= 12);
                
                if (!hasEnoughForWholesale) {
                    // Calcular la cantidad máxima de unidades de un mismo producto
                    const maxQty = Math.max(...Object.values(productQuantities));
                    const productIdWithMaxQty = Object.keys(productQuantities).find(id => productQuantities[id] === maxQty);
                    const productName = cartItems.find(item => item.id == productIdWithMaxQty)?.name || "producto";
                    
                    // Mostrar mensaje de error mejorado
                    els.cartErrorText.innerHTML = `
                        <strong>Modo ${state.l1 === 'wholesale' ? 'Al por Mayor' : 'Por Docena'}:</strong><br>
                        Para comprar en este modo, necesitas al menos 12 unidades del <strong>mismo producto</strong>.
                        <br><br>
                        <strong>Tienes ${maxQty} unidades de "${productName}".</strong>
                        <br><br>
                        <span class="text-blue-600 font-semibold">Sugerencia:</span> 
                        ${maxQty > 0 ? 
                            `Agrega ${12 - maxQty} unidades más de "${productName}" para completar la compra en este modo, 
                            o cambia a compra por unidad.` : 
                            'Agrega 12 unidades del mismo producto.'}
                    `;
                    els.cartErrorMessage.classList.remove('hidden');
                    // Hacer scroll al mensaje
                    els.cartErrorMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    return;
                }
            }
            
            // Ocultar mensaje de error si todo está bien
            els.cartErrorMessage.classList.add('hidden');
            
            alert('¡Compra realizada con éxito! Se ha respetado la lógica de cantidad mínima.');
            cartItems = [];
            cartCount = 0;
            els.globalCartCount.textContent = '0';
            closeCartModal();
        }

        els.cartModal.addEventListener('click', (e) => {
            if (e.target === els.cartModal) closeCartModal();
        });

        // ==================== FUNCIONES MEGA MENU ====================
        function toggleMenu() {
            if (window.innerWidth < 768) {
                els.megaMenu.classList.toggle('mobile-open');
            } else {
                els.megaMenu.classList.toggle('desktop-open');
            }
        }

        function closeMenu() {
            els.megaMenu.classList.remove('mobile-open', 'desktop-open');
        }

        // ==================== RENDERIZADO FILTROS ====================
        function renderL1() {
            els.level1Filters.innerHTML = l1Categories.map(item => `
                <div class="filter-category-1 px-4 py-3 text-sm font-medium text-gray-500 cursor-pointer whitespace-nowrap border-b-2 border-transparent transition-all duration-200 flex-shrink-0 ${state.l1 === item.id ? 'active text-temu-orange border-b-temu-orange font-semibold' : ''}" 
                     onclick="setL1('${item.id}')">
                    ${item.label}
                </div>
            `).join('');
        }

        function renderL2() {
            const currentData = filterData[state.l1];
            if (!currentData) return;

            els.level2Filters.innerHTML = currentData.l2.map(item => `
                <div class="filter-category-2 flex flex-col items-center gap-2 min-w-[70px] cursor-pointer flex-shrink-0 ${state.l2 === item.id ? 'active' : ''}" 
                     onclick="setL2('${item.id}')">
                    <div class="filter-circle w-14 h-14 rounded-full overflow-hidden border-2 border-gray-300 flex items-center justify-center bg-white transition-all duration-200 ${state.l2 === item.id ? 'active border-temu-orange shadow-[0_0_0_2px_rgba(251,119,1,0.2)]' : ''}">
                        <img src="${item.img}" alt="${item.label}" class="w-full h-full object-cover">
                    </div>
                    <div class="filter-name text-xs text-center text-gray-500 font-medium leading-tight ${state.l2 === item.id ? 'active text-temu-orange font-semibold' : ''}">${item.label}</div>
                </div>
            `).join('');
        }

        function renderL3() {
            const currentData = filterData[state.l1];
            if (!currentData || !currentData.l3) {
                // Si no hay datos para L3, ocultar el contenedor
                els.level3Filters.classList.add('hidden');
                return;
            }

            // EN PC: Mostrar TODAS las opciones disponibles para la categoría actual
            if (window.innerWidth >= 768) {
                // Recolectar todas las opciones de L3 para la categoría actual
                let allOptions = new Set();
                
                if (currentData.l3) {
                    for (const subKey in currentData.l3) {
                        if (Array.isArray(currentData.l3[subKey])) {
                            currentData.l3[subKey].forEach(opt => {
                                if (opt !== 'Todos') allOptions.add(opt);
                            });
                        }
                    }
                }
                
                const options = Array.from(allOptions);
                
                if (options.length === 0) {
                    els.level3Filters.classList.add('hidden');
                    return;
                }
                
                els.level3Filters.innerHTML = options.map(opt => `
                    <div class="filter-tag bg-gray-50 border border-gray-300 px-3 py-2 rounded-full text-xs cursor-pointer whitespace-nowrap transition-all duration-200 text-gray-700 font-medium flex-shrink-0 ${state.l3 === opt ? 'active theme-btn text-white border-temu-orange font-semibold bg-temu-orange' : 'hover:bg-gray-200 hover:border-gray-400'}" 
                         onclick="setL3('${opt}')">
                        ${opt}
                    </div>
                `).join('');
                
                // En PC, siempre mostrar el nivel 3 si hay opciones
                if (options.length > 0) {
                    els.level3Filters.classList.remove('hidden');
                } else {
                    els.level3Filters.classList.add('hidden');
                }
            } 
            // EN MÓVIL: Comportamiento original (dependiente del subfiltro)
            else {
                if (!currentData.l3[state.l2]) {
                    els.level3Filters.classList.add('hidden');
                    return;
                }

                const options = currentData.l3[state.l2];
                els.level3Filters.innerHTML = options.map(opt => `
                    <div class="filter-tag bg-gray-50 border border-gray-300 px-3 py-2 rounded-full text-xs cursor-pointer whitespace-nowrap transition-all duration-200 text-gray-700 font-medium flex-shrink-0 ${state.l3 === opt ? 'active theme-btn text-white border-temu-orange font-semibold bg-temu-orange' : 'hover:bg-gray-200 hover:border-gray-400'}" 
                         onclick="setL3('${opt}')">
                        ${opt}
                    </div>
                `).join('');
                
                if (options.length > 0 && state.l2 !== 'all') {
                    els.level3Filters.classList.remove('hidden');
                } else {
                    els.level3Filters.classList.add('hidden');
                }
            }
        }

        function renderMenuL1() {
            els.menuL1.innerHTML = l1Categories.map(item => `
                <div class="mm-item px-4 py-2.5 cursor-pointer text-sm text-gray-500 flex justify-between items-center transition-all duration-200 ${state.l1 === item.id ? 'active bg-white text-temu-orange font-semibold border-l-4 border-temu-orange' : ''}" 
                     onmouseenter="renderMenuL2('${item.id}')" 
                     onclick="menuSelect('${item.id}', 'all')">
                    <span>${item.label}</span>
                    <i data-lucide="chevron-right" width="14"></i>
                </div>
            `).join('');
            lucide.createIcons();
            renderMenuL2(state.l1 || 'all');
        }

        function renderMenuL2(l1Id) {
            const allItems = document.querySelectorAll('.mm-item');
            allItems.forEach(el => el.classList.remove('active', 'bg-white', 'text-temu-orange', 'font-semibold', 'border-l-4', 'border-temu-orange'));
            
            const activeItem = Array.from(allItems).find(el => el.getAttribute('onclick').includes(`'${l1Id}'`));
            if(activeItem) {
                activeItem.classList.add('active', 'bg-white', 'text-temu-orange', 'font-semibold', 'border-l-4', 'border-temu-orange');
            }

            const data = filterData[l1Id];
            if (!data) {
                els.menuL2.innerHTML = '<p class="text-gray-500 text-sm">No hay subcategorías</p>';
                return;
            }

            els.menuL2.innerHTML = data.l2.map(item => `
                <div class="filter-category-2 flex flex-col items-center gap-2 min-w-[80px] cursor-pointer" onclick="menuSelect('${l1Id}', '${item.id}')">
                    <div class="filter-circle w-14 h-14 rounded-full overflow-hidden border-2 border-gray-300 flex items-center justify-center bg-white hover:border-temu-orange transition-colors">
                        <img src="${item.img}" alt="${item.label}" class="w-full h-full object-cover">
                    </div>
                    <div class="filter-name text-xs text-center text-gray-500 font-medium leading-tight">${item.label}</div>
                </div>
            `).join('');
        }

        function menuSelect(l1Id, l2Id) {
            state.l1 = l1Id;
            state.l2 = l2Id;
            state.l3 = '';
            
            renderMenuL1();
            updateUI();
            closeMenu();
        }

        // ==================== LOGICA FILTROS ====================
        function setL1(id) {
            state.l1 = id;
            state.l2 = 'all';
            state.l3 = '';
            visibleProducts = productsPerPage; // Resetear paginación
            updateUI();
        }

        function setL2(id) {
            state.l2 = id;
            state.l3 = '';
            visibleProducts = productsPerPage; // Resetear paginación
            updateUI();
        }

        function setL3(val) {
            state.l3 = val;
            visibleProducts = productsPerPage; // Resetear paginación
            renderL3();
            filterProducts();
            updateBreadcrumbs();
        }

        // Función para actualizar el indicador visual de filtros activos
        function updateBreadcrumbs() {
            const l1Label = l1Categories.find(c => c.id === state.l1)?.label || 'Todos';
            let l2Label = '';
            let l3Label = '';
            
            // Obtener etiqueta L2 si no es 'all'
            if (state.l2 !== 'all') {
                const l2Data = filterData[state.l1]?.l2.find(s => s.id === state.l2);
                l2Label = l2Data ? ` › ${l2Data.label}` : '';
            }
            
            // Obtener etiqueta L3 si existe
            if (state.l3 && state.l3 !== '' && state.l3 !== 'Todos') {
                l3Label = ` › ${state.l3}`;
            }
            
            // Crear el HTML del breadcrumb
            const breadcrumbHTML = `
                <span class="text-temu-orange">
                    <i data-lucide="filter" class="w-4 h-4 inline mr-1"></i>
                    <span class="font-bold">Filtros:</span>
                </span>
                <span class="ml-1">${l1Label}${l2Label}${l3Label}</span>
                ${(state.l1 !== 'all' || state.l2 !== 'all' || (state.l3 && state.l3 !== '')) ? 
                  `<button onclick="resetFilters()" class="ml-3 text-xs text-gray-500 hover:text-temu-orange border border-gray-300 hover:border-temu-orange px-2 py-1 rounded transition-colors">
                    <i data-lucide="x-circle" class="w-3 h-3 inline mr-1"></i>Limpiar filtros
                   </button>` : ''}
            `;
            
            els.activeFilters.innerHTML = breadcrumbHTML;
            lucide.createIcons();
        }

        function resetFilters() {
            state.l1 = 'all';
            state.l2 = 'all';
            state.l3 = '';
            visibleProducts = productsPerPage;
            updateUI();
        }

        function updateUI() {
            renderL1();
            updateVisibility();
            filterProducts();
            updateBreadcrumbs();
        }

        function updateVisibility() {
            // En móvil: mostrar L2 y L3 según corresponda
            if (window.innerWidth < 768) {
                if (state.l1 === 'all' || !filterData[state.l1]) {
                    els.level2Filters.classList.add('hidden');
                    els.level3Filters.classList.add('hidden');
                    return;
                }
                
                els.level2Filters.classList.remove('hidden');
                renderL2();
                
                const currentData = filterData[state.l1];
                const hasL3 = currentData.l3 && currentData.l3[state.l2];
                if (hasL3 && state.l2 !== 'all') {
                    renderL3();
                    els.level3Filters.classList.remove('hidden');
                } else {
                    els.level3Filters.classList.add('hidden');
                }
            } 
            // En PC: comportamiento diferente
            else {
                // En PC, ocultamos L2 (se usa el mega menú)
                els.level2Filters.classList.add('hidden');
                
                // Pero MOSTRAMOS L3 siempre que haya opciones (renderL3 ya maneja esto)
                renderL3();
            }
        }

        // ==================== SISTEMA DE PRODUCTOS CON PAGINACIÓN ====================
        function filterProducts() {
            let filtered = productsDatabase;

            // Lógica especial para 'wholesale' y 'dozen' (RESTAURADA)
            if (state.l1 === 'wholesale' || state.l1 === 'dozen') {
                // Mostramos TODOS los productos para que el emprendedor elija
                filtered = productsDatabase; 
            } else if (state.l1 !== 'all') {
                filtered = filtered.filter(p => p.category === state.l1);
            }

            if (state.l2 !== 'all' && state.l1 !== 'all' && state.l1 !== 'wholesale' && state.l1 !== 'dozen') {
                filtered = filtered.filter(p => p.subcategory === state.l2);
            }
            
            if (state.l3 && state.l3 !== '' && state.l3 !== 'Todos') {
                filtered = filtered.filter(p => p.tag === state.l3);
            }

            // Guardar productos filtrados para paginación
            currentFilteredProducts = filtered;
            
            // Resetear productos visibles
            visibleProducts = productsPerPage;
            
            renderProducts();
        }

        function renderProducts() {
            const products = currentFilteredProducts;
            
            if (products.length === 0) {
                els.productsGrid.innerHTML = '<p class="col-span-full text-center p-8 text-gray-500">No hay productos con estos filtros.</p>';
                els.loadMoreContainer.classList.add('hidden');
                return;
            }

            // Detectar si estamos en modo descuento
            const isDiscountMode = state.l1 === 'wholesale' || state.l1 === 'dozen';

            // Mostrar solo los primeros 'visibleProducts'
            const productsToShow = products.slice(0, visibleProducts);
            
            els.productsGrid.innerHTML = productsToShow.map(p => {
                // Calcular precio a mostrar
                const displayPrice = isDiscountMode ? (p.price * 0.8) : p.price; // 20% descuento simulado
                const priceLabel = isDiscountMode ? 'Precio Emprendedor' : '';

                return `
                <div class="product-card" onclick="openProductModal(${p.id})">
                    <div class="product-image-container">
                        <img src="${p.image}" alt="${p.name}" class="product-image">
                        <button class="product-cart-btn" onclick="addToCartDirect(${p.id}, event)">
                            <i data-lucide="shopping-cart" width="16"></i>
                        </button>
                    </div>
                    <div class="product-name px-2 py-3 flex-grow">${p.name}</div>
                    <div class="flex items-center mb-1 px-2">
                        <div class="flex text-yellow-400 mr-2">
                            ${renderStars(p.rating)}
                        </div>
                        <span class="text-xs text-gray-500">(${p.reviews})</span>
                    </div>
                    <div class="px-2 pb-3">
                        <div class="product-price text-base font-normal">DOP$ ${displayPrice.toLocaleString('es-DO', {minimumFractionDigits: 2})}</div>
                        ${isDiscountMode ? `<div class="text-[10px] text-green-600 font-bold">${priceLabel}</div>` : ''}
                    </div>
                    <div class="text-xs text-gray-500 px-2 pb-3">${p.shipping}</div>
                </div>
            `}).join('');
            
            // Mostrar u ocultar botón "Ver más"
            if (products.length > visibleProducts) {
                els.loadMoreContainer.classList.remove('hidden');
                els.loadMoreContainer.querySelector('button').innerHTML = `
                    Ver más productos (${products.length - visibleProducts} restantes)
                `;
            } else {
                els.loadMoreContainer.classList.add('hidden');
            }
            
            lucide.createIcons();
        }

        // Función para cargar más productos
        function loadMoreProducts() {
            visibleProducts += productsPerPage;
            renderProducts();
        }

        function renderStars(rating) {
            const fullStars = Math.floor(rating);
            const hasHalfStar = rating % 1 >= 0.5;
            let stars = '';
            
            for (let i = 0; i < fullStars; i++) {
                stars += '<svg class="w-3 h-3 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.817 2.045a1 1 0 00-.363 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.817-2.045a1 1 0 00-1.176 0l-2.817 2.045c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.029 8.72c-.783-.57-.381-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z"/></svg>';
            }
            
            if (hasHalfStar) {
                stars += '<svg class="w-3 h-3 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.817 2.045a1 1 0 00-.363 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.817-2.045a1 1 0 00-1.176 0l-2.817 2.045c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.029 8.72c-.783-.57-.381-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" clip-path="url(#half-star)"/><defs><clipPath id="half-star"><rect x="0" y="0" width="10" height="20"/></clipPath></defs></svg>';
            }
            
            const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
            for (let i = 0; i < emptyStars; i++) {
                stars += '<svg class="w-3 h-3 fill-current text-gray-300" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.817 2.045a1 1 0 00-.363 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.817-2.045a1 1 0 00-1.176 0l-2.817 2.045c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.029 8.72c-.783-.57-.381-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z"/></svg>';
            }
            
            return stars;
        }

        // ==================== LÓGICA DEL MODAL DE PRODUCTO ====================
        function openProductModal(productId) {
            const product = productsDatabase.find(p => p.id === productId);
            if (!product) return;

            modalState.product = product;
            modalState.color = product.colors[0];
            modalState.size = product.sizes[0];
            modalState.qty = 1;

            // Ajustar precio en modal según modo
            const isDiscountMode = state.l1 === 'wholesale' || state.l1 === 'dozen';
            const price = isDiscountMode ? (product.price * 0.8) : product.price;

            els.modalMainImage.src = product.image;
            els.modalTitle.textContent = product.name;
            els.modalPrice.textContent = `DOP$ ${price.toLocaleString('es-DO', {minimumFractionDigits: 2})}`;
            els.modalInputQty.value = 1;
            document.getElementById('modalColorLabel').textContent = modalState.color;

            renderModalColors();
            renderModalSizes();

            els.productModalOverlay.classList.remove('hidden');
            els.productModalOverlay.classList.add('flex');
            setTimeout(() => {
                els.productModalOverlay.classList.remove('opacity-0');
                els.productModalContent.classList.remove('translate-y-full');
            }, 50);
        }

        function closeProductModal() {
            els.productModalOverlay.classList.add('opacity-0');
            els.productModalContent.classList.add('translate-y-full');
            setTimeout(() => {
                els.productModalOverlay.classList.remove('flex');
                els.productModalOverlay.classList.add('hidden');
            }, 300);
        }

        els.productModalOverlay.addEventListener('click', (e) => {
            if (e.target === els.productModalOverlay) closeProductModal();
        });

        function renderModalColors() {
            const colors = modalState.product.colors;
            els.colorContainer.innerHTML = colors.map(color => `
                <div onclick="selectModalColor('${color}')" 
                     class="color-card cursor-pointer rounded-md p-1 border border-gray-300 ${modalState.color === color ? 'selected border-black bg-gray-50' : ''}">
                    <div class="aspect-square bg-gray-200 rounded overflow-hidden mb-1">
                        <div class="w-full h-full bg-gray-300 flex items-center justify-center text-[10px] text-gray-500">${color.substring(0,2)}</div>
                    </div>
                    <div class="text-center text-xs font-medium text-gray-700 truncate">${color}</div>
                </div>
            `).join('');
            document.getElementById('modalColorLabel').textContent = modalState.color;
        }

        function selectModalColor(color) {
            modalState.color = color;
            renderModalColors();
        }

        function renderModalSizes() {
            const sizes = modalState.product.sizes;
            els.sizeContainer.innerHTML = sizes.map(size => `
                <button onclick="selectModalSize('${size}')" 
                        class="size-btn h-9 min-w-[3rem] px-3 border rounded-full text-sm flex items-center justify-center mr-1 mb-1 
                        ${modalState.size === size ? 'selected bg-black text-white border-black' : 'border-gray-300 text-gray-600 hover:border-gray-400'}">
                    ${size}
                </button>
            `).join('');
        }

        function selectModalSize(size) {
            modalState.size = size;
            renderModalSizes();
        }

        function updateModalQty(change) {
            let next = modalState.qty + change;
            if (next < 1) next = 1;
            modalState.qty = next;
            els.modalInputQty.value = next;
        }

        // ==================== LÓGICA CARRITO ====================
        function addToCartDirect(productId, event) {
            event.stopPropagation();
            
            const product = productsDatabase.find(p => p.id === productId);
            if (!product) return;
            
            // Usar precio con descuento si corresponde
            const isDiscountMode = state.l1 === 'wholesale' || state.l1 === 'dozen';
            const finalPrice = isDiscountMode ? (product.price * 0.8) : product.price;

            // Verificar si ya existe en el carrito
            const existingItem = cartItems.find(item => item.id === productId);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cartItems.push({
                    id: product.id,
                    name: product.name,
                    price: finalPrice,
                    image: product.image,
                    quantity: 1
                });
            }
            
            cartCount += 1;
            els.globalCartCount.textContent = cartCount;
            
            showToast("Añadido a la cesta");
        }

        function addToCartFromModal() {
            const product = modalState.product;
            
            // Usar precio con descuento si corresponde
            const isDiscountMode = state.l1 === 'wholesale' || state.l1 === 'dozen';
            const finalPrice = isDiscountMode ? (product.price * 0.8) : product.price;

            // Verificar si ya existe en el carrito
            const existingItem = cartItems.find(item => item.id === product.id);
            if (existingItem) {
                existingItem.quantity += modalState.qty;
            } else {
                cartItems.push({
                    id: product.id,
                    name: product.name,
                    price: finalPrice,
                    image: product.image,
                    quantity: modalState.qty
                });
            }
            
            cartCount += modalState.qty;
            els.globalCartCount.textContent = cartCount;
            
            closeProductModal();
            showToast("Añadido a la cesta");
        }

        function showToast(message) {
            const toast = els.toast;
            const toastMessageSpan = document.getElementById('toastMessage');

            toastMessageSpan.innerHTML = `
                <div class="bg-green-600 rounded-full p-1 flex items-center justify-center">
                    <svg class="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                ${message}
             `;
            
            toast.classList.remove('hidden');
            toast.classList.add('animate-toast-enter');

            setTimeout(() => {
                toast.classList.remove('animate-toast-enter');
                toast.classList.add('animate-toast-exit');
                setTimeout(() => {
                    toast.classList.add('hidden');
                }, 300);
            }, 2000);
        }

        // ==================== INICIALIZACIÓN ====================
        function init() {
            lucide.createIcons();
            renderL1();
            renderMenuL1();
            updateVisibility();
            filterProducts();
            
            // Configuración del Mega Menu (Hover para desktop)
            if (window.innerWidth >= 768) {
                const wrapper = document.getElementById('categoriesWrapper');
                const menu = document.getElementById('megaMenu');
                
                wrapper.addEventListener('mouseenter', () => {
                    menu.classList.add('desktop-open');
                });
                
                wrapper.addEventListener('mouseleave', () => {
                    menu.classList.remove('desktop-open');
                });
            }
            
            document.addEventListener('click', (e) => {
                const menu = document.getElementById('megaMenu');
                const wrapper = document.getElementById('categoriesWrapper');
                if (window.innerWidth < 768 && menu.classList.contains('mobile-open') && 
                    !wrapper.contains(e.target) && !menu.contains(e.target)) {
                    closeMenu();
                }
            });
            
            window.addEventListener('resize', () => {
                const menu = document.getElementById('megaMenu');
                if (window.innerWidth >= 768) {
                    menu.classList.remove('mobile-open');
                } else {
                    menu.classList.remove('desktop-open');
                }
                updateUI();
            });
            
            // Inicializar paginación
            visibleProducts = productsPerPage;
        }

        init();