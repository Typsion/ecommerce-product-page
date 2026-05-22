const cart_img = document.getElementById("img-cart");
const cart_content = document.getElementById("cart-info");
const img_plus = document.getElementById("img-plus");
const img_minus = document.getElementById("img-minus");
const productQuantityEl = document.getElementById("product__quantity");
let quantity = 0;
const add_to_cart_btn = document.getElementById("product__add-to-cart-btn");
const cartEmptyMessage = document.getElementById("cart__emptyMessage");
const cartFilled = document.getElementById("cart__filled");
const cartQuantitySpan = document.getElementById("cart__filled--quantitySpan");
const finalPrice = document.getElementById("cart__filled--finalPrice");
let total;
const btn_deleteProduct = document.getElementById("icon-wastebasket");
const icon_quantity = document.getElementById("cart__miniIcon-quantity");
let p_quantity = document.getElementById("quantity-icon");



let main_img_product = document.getElementById("img-product");
let thumbnails = document.querySelectorAll(".thumbnail");


cart_img.addEventListener("click", function(event) {
    event.stopPropagation();
    cart_content.classList.toggle("showContent");
});
cart_content.addEventListener("mouseenter", function() {
    cart_content.classList.add("showContent");
});

cart_content.addEventListener("mouseleave", function() {
    cart_content.classList.remove("showContent");
});

cart_img.addEventListener("mouseenter", function(){
    cart_content.classList.add("showContent");
});
cart_img.addEventListener("mouseleave", function() {
    setTimeout(() => {
        if (!cart_content.matches(':hover')) {
            cart_content.classList.remove("showContent");
        }
    }, 200);
});

function render() {
    productQuantityEl.textContent = quantity;
}
img_plus.addEventListener("click", function () {
    quantity++;
    render();
});

img_minus.addEventListener("click", function () {
    if (quantity > 0) {
        quantity--;
        render();
    }
});

add_to_cart_btn.addEventListener("click", function(){
    if(quantity > 0){
        cartEmptyMessage.style.display = "none";
        cartFilled.style.display = "flex";
        cartQuantitySpan.textContent = quantity;
        total = quantity * 125;
        finalPrice.textContent = "$" + total + ".00";
        p_quantity.textContent = quantity;
        icon_quantity.style.display = "flex";
        quantity = 0;
        
        render();
    } else {
        alert("Najpierw wybierz ilość (kliknij +)");
    }
});
btn_deleteProduct.addEventListener("click", function(){
    cartEmptyMessage.style.display = "flex";
    cartFilled.style.display = "none";
});

thumbnails.forEach(img => {
    img.parentElement.addEventListener("click", () => {

        document.querySelectorAll(".thumb-outline").forEach(t => {
            t.classList.remove("active");
        });

        document.querySelectorAll(".thumbnail").forEach(t => {
            t.classList.remove("active");
        });

        img.parentElement.classList.add("active");
        img.classList.add("active"); 

        main_img_product.src = img.dataset.full;
    });
});



const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxClose = document.querySelector(".lightbox-close");
const lightboxThumbnails = document.querySelector(".lightbox-thumbnails");


main_img_product.addEventListener("click", function() {
    if (window.innerWidth <= 768) return;
    lightboxImg.src = main_img_product.src;
    lightbox.classList.add("show");
    document.body.style.overflow = "hidden"; 
    

    lightboxThumbnails.innerHTML = "";
    thumbnails.forEach(thumb => {
        const newThumb = document.createElement("img");
        newThumb.src = thumb.src;
        newThumb.dataset.full = thumb.dataset.full;
        newThumb.addEventListener("click", function(e) {
            e.stopPropagation();
            lightboxImg.src = this.dataset.full;
            main_img_product.src = this.dataset.full; 
            

            document.querySelectorAll(".thumb-outline").forEach(t => t.classList.remove("active"));
            document.querySelectorAll(".thumbnail").forEach(t => t.classList.remove("active"));
            this.parentElement.parentElement.classList.add("active");
            this.classList.add("active");
        });
        lightboxThumbnails.appendChild(newThumb);
    });
});



function closeLightbox() {
    lightbox.classList.remove("show");
    document.body.style.overflow = ""; 
}

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", function(e) {
    if (e.target === lightbox) closeLightbox();
});


const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");
let currentIndex = 0;


const allImages = Array.from(thumbnails).map(t => t.dataset.full);

function updateLightboxImage(index) {
    currentIndex = (index + allImages.length) % allImages.length;
    lightboxImg.src = allImages[currentIndex];
}


if (lightboxPrev) {
    lightboxPrev.addEventListener("click", function(e) {
        e.stopPropagation();
        updateLightboxImage(currentIndex - 1);
    });
}

if (lightboxNext) {
    lightboxNext.addEventListener("click", function(e) {
        e.stopPropagation();
        updateLightboxImage(currentIndex + 1);
    });
}


main_img_product.addEventListener("click", function() {
    if (window.innerWidth <= 768) return;
    const currentSrc = main_img_product.src;
    currentIndex = allImages.findIndex(img => img === currentSrc);
    lightboxImg.src = currentSrc;
    lightbox.classList.add("show");
    
});

document.querySelectorAll(".thumb-outline")[0]?.classList.add("active");
document.querySelectorAll(".thumbnail")[0]?.classList.add("active");
