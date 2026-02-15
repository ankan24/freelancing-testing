// IMAGE SLIDER
let slides = document.querySelectorAll(".slider img");
let index = 0;

setInterval(() => {
    slides[index].classList.remove("active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("active");
}, 3000);


// DARK MODE
const toggle = document.getElementById("darkToggle");

toggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
});





//! Menu---------------------------------------------------------------------
function filterMenu(category) {
    const items = document.querySelectorAll(".menu-item");

    items.forEach(item => {
        if(category === "all") {
            item.style.display = "block";
        } else {
            if(item.classList.contains(category)) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        }
    });
}


//! Gallery---------------------------------------------------------------------
// LIGHTBOX FUNCTION
const galleryImages = document.querySelectorAll(".gallery-item img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close");

galleryImages.forEach(img => {
    img.addEventListener("click", () => {
        lightbox.style.display = "flex";
        lightboxImg.src = img.src;
    });
});

closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
});

lightbox.addEventListener("click", (e) => {
    if(e.target !== lightboxImg){
        lightbox.style.display = "none";
    }
});


// ! Contact ----------------------------------------------------------------------
// CONTACT FORM VALIDATION
const form = document.getElementById("contactForm");
const message = document.getElementById("formMessage");

if(form){
    form.addEventListener("submit", function(e){
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const userMessage = document.getElementById("message").value.trim();

        if(name === "" || email === "" || userMessage === ""){
            message.textContent = "Please fill all fields!";
            message.style.color = "red";
        } else {
            message.textContent = "Message sent successfully!";
            message.style.color = "green";
            form.reset();
        }
    });
}









