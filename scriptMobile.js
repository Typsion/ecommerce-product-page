
const menuBtn = document.getElementById("btn-menu");
const mobileMenu = document.getElementById("mobileMenu");
const mobileMenuOverlay = document.getElementById("mobileMenuOverlay");
const closeMenuBtn = document.getElementById("closeMenu");

function openMobileMenu() {
    mobileMenu.classList.add("show");
    mobileMenuOverlay.classList.add("show");
    document.body.style.overflow = "hidden";
}

function closeMobileMenu() {
    mobileMenu.classList.remove("show");
    mobileMenuOverlay.classList.remove("show");
    document.body.style.overflow = "";
}

if (menuBtn) {
    menuBtn.addEventListener("click", openMobileMenu);
}

if (closeMenuBtn) {
    closeMenuBtn.addEventListener("click", closeMobileMenu);
}

if (mobileMenuOverlay) {
    mobileMenuOverlay.addEventListener("click", closeMobileMenu);
}


document.querySelectorAll(".mobile-menu-nav a").forEach(link => {
    link.addEventListener("click", closeMobileMenu);
});

const productImages = [
    "./images/image-product-1.jpg",
    "./images/image-product-2.jpg",
    "./images/image-product-3.jpg",
    "./images/image-product-4.jpg"
];

let currentMobileIndex = 0;

const mobileImgProduct = document.getElementById("img-product");
const mobilePrevBtn = document.getElementById("mobilePrev");
const mobileNextBtn = document.getElementById("mobileNext");


function updateMobileImage() {
    mobileImgProduct.src = productImages[currentMobileIndex];
}

mobileNextBtn.addEventListener("click", () => {
    currentMobileIndex++;
    if (currentMobileIndex >= productImages.length) {
        currentMobileIndex = 0;
    }
    updateMobileImage();
});


mobilePrevBtn.addEventListener("click", () => {
    currentMobileIndex--;
    if (currentMobileIndex < 0) {
        currentMobileIndex = productImages.length - 1; 
    }
    updateMobileImage();
});