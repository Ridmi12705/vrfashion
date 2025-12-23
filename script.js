
const products = [
    { name: "Luxury Party Dress", price: 4500, img: "01 girl.jpg", category: "ladies" },
    { name: "Silk Night Kit", price: 2200, img: "cfullkit.jpg", category: "ladies" },
    { name: "Gents Night Kit", price: 3200, img: "gents1.jpg", category: "gents" },
    { name: "Family Blue Set", price: 5500, img: "familyfullkit.jpg", category: "family" },
    { name: "Baby Romper", price: 1200, img: "family.jpg", category: "baby" }
    // තවත් ඇඳුම් මෙලෙසම category එක නිවැරදිව දමා එකතු කරන්න...
];

function displayProducts() {
    const container = document.getElementById('product-container');
    if (!container) return;

    
    const categories = {
        ladies: { title: "Ladies Wear", id: "ladies", html: "" },
        gents: { title: "Gents Wear", id: "gents", html: "" },
        couples: { title: "Couple Sets", id: "couples", html: "" },
        baby: { title: "Baby Wear", id: "baby", html: "" }
        ,family: { title: "Family Sets", id: "family", html: "" }
        
    };

    
    products.forEach(product => {
        if (categories[product.category]) {
            categories[product.category].html += `
            <div class="product-card">
                <img src="assets/images/${product.img}" class="product-img">
                <h3>${product.name}</h3>
                <span class="price">LKR ${product.price}</span>
                <div class="selection-area">
                    <select class="order-size">
                        <option value="XS">XS</option>
                        <option value="M">M</option>
                        <option value="L">L</option>
                        <option value="XL">XL</option>
                    </select>
                    <input type="number" class="order-qty" value="1" min="1" style="width: 45px;">
                </div>
                <button onclick="sendOrder(this)" class="btn-small">Order Now</button>
            </div>`;
        }
    });

   
    let finalHTML = "";
    for (let key in categories) {
        if (categories[key].html !== "") {
            finalHTML += `
                <div id="${categories[key].id}" class="category-group">
                    <h2 class="category-heading">${categories[key].title}</h2>
                    <div class="product-grid">${categories[key].html}</div>
                </div>`;
        }
    }
    container.innerHTML = finalHTML;
    if(window.location.hash) {
        setTimeout(() => {
            const el = document.querySelector(window.location.hash);
            if (el) {
                 el.scrollIntoView({ behavior: "smooth" });
            }
        }, 500);
    }
}

// WhatsApp Order Function
function sendOrder(element) {
    const card = element.closest('.product-card');
    const productName = card.querySelector('h3').innerText;
    const priceText = card.querySelector('.price').innerText;
    const price = priceText.replace(/[^\d]/g, ''); 
    const size = card.querySelector('.order-size').value;
    const qty = card.querySelector('.order-qty').value;
    const total = parseInt(price) * parseInt(qty);
    
    const phoneNumber = "94716176459";
    const message = `*New Order*%0A*Product:* ${productName}%0A*Size:* ${size}%0A*Qty:* ${qty}%0A*Total:* LKR ${total}`;
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
}

document.addEventListener('DOMContentLoaded', displayProducts);
// Smooth Scroll for Category Links
document.querySelectorAll('.categories a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId.startsWith("#")) {
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            
                history.pushState(null, null, targetId);
            }
        }
    });
});