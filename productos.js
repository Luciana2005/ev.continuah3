// ----- Modal contenido -----
    const customizeModal = document.getElementById('customizeModal');
    const productName = document.getElementById('product-name');
    const closeBtn = document.querySelector('.close-btn');
    let selectedProduct = null;

    document.querySelectorAll('.customize-btn').forEach(button => {
        button.addEventListener('click', () => {
          selectedProduct = button.dataset.product;
          productName.textContent = selectedProduct;
          customizeModal.style.display = 'flex';
        });
    });

    closeBtn.addEventListener('click', () => {
        customizeModal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === customizeModal) {
          customizeModal.style.display = 'none';
        }
    });

    // ----- Carrito-----
    const cartIcon = document.getElementById('cart-icon');
    const cartModal = document.getElementById('cart-modal');
    const closeBtnCart = document.querySelector('.close');
    const cartItems = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');
    let cart = [];

    // Botón "Añadir al carrito" dentro del modal
    document.querySelector('.add-to-cart').addEventListener('click', () => {
        const sugar = document.getElementById('sugar').value;
        const flour = document.getElementById('flour').value;
        const gluten = document.querySelector('input[name="gluten"]:checked').value;
        const notes = document.getElementById('notes').value.trim();

        // Asignar precio según el producto
    let price = 0;
        if (selectedProduct === 'Brownies de limón') price = 20;
        else if (selectedProduct === 'Panqueques') price = 25;
        else if (selectedProduct === 'Queque de limón') price = 45;
        else if (selectedProduct === 'Galletas de limón') price = 15;
        else if (selectedProduct === 'Torta de limón') price = 55;
        else if (selectedProduct === 'Mochis de limón') price = 35;

    // Agregar al carrito con personalización
    cart.push({
          name: selectedProduct,
          price: price,
          details: `Azúcar: ${sugar}, Harina: ${flour}, ${gluten === 'con' ? 'Con gluten' : 'Sin gluten'}. ${notes ? 'Notas: ' + notes : ''}`
    });

    updateCart();

    // Cerrar modal
    customizeModal.style.display = 'none';

    // Resetear campos
    document.getElementById('notes').value = '';
    });

    // Actualizar carrito visualmente
    function updateCart() {
        cartItems.innerHTML = '';
        cart.forEach((item, index) => {
          const li = document.createElement('li');
          li.innerHTML = `
            <strong>${item.name}</strong> - Bs ${item.price}<br>
            <small>${item.details}</small>
          `;
          li.addEventListener('click', () => {
            cart.splice(index, 1);
            updateCart();
          });
          cartItems.appendChild(li);
    });

    cartCount.textContent = cart.length;
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartTotal.textContent = total.toFixed(2);
    }

    // Mostrar/ocultar modal del carrito
    cartIcon.addEventListener('click', () => cartModal.style.display = 'flex');
    closeBtnCart.addEventListener('click', () => cartModal.style.display = 'none');
    window.addEventListener('click', e => {
        if (e.target === cartModal) cartModal.style.display = 'none';
    });

    // Finalizar compra
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
          alert('Tu carrito está vacío 🍰');
          return;
        }
        alert('¡Gracias por tu compra! 🧁');
        cart = [];
        updateCart();
        cartModal.style.display = 'none';
    });