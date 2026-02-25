document.addEventListener('DOMContentLoaded', () => {
    const cart = {}; // Objeto para guardar los productos en el carrito

    const updateCartSummary = () => {
        const cartItemsElement = document.getElementById('cart-items');
        const cartTotalElement = document.getElementById('cart-total');
        let total = 0;
        let itemsHtml = '';

        for (const id in cart) {
            const item = cart[id];
            itemsHtml += `<li>${item.nombre} x ${item.cantidad} - $${item.precio * item.cantidad}</li>`;
            total += item.precio * item.cantidad;
        }

        cartItemsElement.innerHTML = itemsHtml;
        cartTotalElement.textContent = total;
    };

    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', (event) => {
            const id = event.target.dataset.id;
            const nombre = event.target.dataset.nombre;
            const precio = parseFloat(event.target.dataset.precio);

            if (cart[id]) {
                cart[id].cantidad++;
            } else {
                cart[id] = { nombre, precio, cantidad: 1 };
            }
            alert(`¡Has añadido ${nombre} al carrito!`);
            updateCartSummary();
        });
    });

    document.getElementById('send-whatsapp').addEventListener('click', () => {
        const phoneNumber = '573143479775'; // Reemplaza con tu número de WhatsApp real (con código de país)
        let message = '¡Hola! Me gustaría hacer el siguiente pedido:\n\n';
        let total = 0;

        for (const id in cart) {
            const item = cart[id];
            message += `- ${item.nombre} x ${item.cantidad} ($${item.precio * item.cantidad})\n`;
            total += item.precio * item.cantidad;
        }

        message += `\nTotal a pagar: $${total}\n`;
        message += '¡Gracias!';

        const encodedMessage = encodeURIComponent(message);
        window.open(`https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodedMessage}`, '_blank');
    });

    updateCartSummary(); // Inicializa el resumen del carrito al cargar
});