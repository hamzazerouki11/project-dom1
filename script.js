// Fonction pour calculer et mettre à jour le prix total
function updateTotalPrice() {
    const cartItems = document.querySelectorAll('.cart-item');
    let total = 0;

    cartItems.forEach(item => {
        const price = parseFloat(item.dataset.price);
        const quantity = parseInt(item.querySelector('.quantity').textContent);
        total += price * quantity;
    });

    const totalElement = document.getElementById('totalPrice');
    totalElement.textContent = total.toFixed(2) + ' €';
    
    // Ajouter animation au prix
    totalElement.classList.add('updated');
    setTimeout(() => {
        totalElement.classList.remove('updated');
    }, 500);
}

// Gestion des boutons + (augmenter la quantité)
document.querySelectorAll('.plus-btn').forEach(button => {
    button.addEventListener('click', function() {
        const cartItem = this.closest('.cart-item');
        const quantityElement = cartItem.querySelector('.quantity');
        let quantity = parseInt(quantityElement.textContent);
        
        quantity++;
        quantityElement.textContent = quantity;
        
        updateTotalPrice();
    });
});

// Gestion des boutons - (diminuer la quantité)
document.querySelectorAll('.minus-btn').forEach(button => {
    button.addEventListener('click', function() {
        const cartItem = this.closest('.cart-item');
        const quantityElement = cartItem.querySelector('.quantity');
        let quantity = parseInt(quantityElement.textContent);
        
        // Ne pas descendre en dessous de 1
        if (quantity > 1) {
            quantity--;
            quantityElement.textContent = quantity;
            updateTotalPrice();
        }
    });
});

// Gestion des boutons de suppression
document.querySelectorAll('.delete-btn').forEach(button => {
    button.addEventListener('click', function() {
        const cartItem = this.closest('.cart-item');
        
        // Ajouter l'animation de suppression
        cartItem.classList.add('removing');
        
        // Supprimer l'élément après l'animation
        setTimeout(() => {
            cartItem.remove();
            updateTotalPrice();
            
            // Vérifier si le panier est vide
            const remainingItems = document.querySelectorAll('.cart-item');
            if (remainingItems.length === 0) {
                document.getElementById('cartItems').innerHTML = 
                    '<p style="text-align: center; color: #666; font-size: 1.2em; padding: 40px;">Votre panier est vide</p>';
            }
        }, 500);
    });
});

// Gestion des boutons "J'aime" (cœur)
document.querySelectorAll('.like-btn').forEach(button => {
    button.addEventListener('click', function() {
        this.classList.toggle('liked');
        
        // Changer le symbole du cœur
        if (this.classList.contains('liked')) {
            this.textContent = '♥';
        } else {
            this.textContent = '♡';
        }
    });
});

// Initialiser le prix total au chargement de la page
updateTotalPrice();
