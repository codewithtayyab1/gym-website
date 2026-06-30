function goContact() {

    const toast = document.getElementById("toast");

    toast.classList.add("show");

    setTimeout(function () {

        window.location.href = "contact.html";

    }, 1500);
};
function submitForm() {
    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const msg = document.getElementById("contactMsg").value.trim();

    if (!name || !email || !msg) {
        alert("Please fill all fields.");
        return;
    }
    document.getElementById("overlay").style.display = "block";
    document.getElementById("popup").style.display = "block";
}
const currentPage = location.pathname.split("/").pop();
document.querySelectorAll("nav ul li a").forEach(link => {
    if (link.getAttribute("href") === currentPage) {
        link.style.background = "red";
        link.style.border = "1px solid red";
    }
});

function closePopup(){

    document.getElementById("overlay").style.display = "none";
    document.getElementById("popup").style.display = "none";
}

const images = document.querySelectorAll(".gallery img");

images.forEach(function (img) {

    img.addEventListener("click", function () {

        img.classList.toggle("active");

    });

});

window.addEventListener("scroll", function(){

    const nav = document.querySelector("nav");

    if(window.scrollY > 50){

        nav.classList.add("scrolled");

    }

    else{

        nav.classList.remove("scrolled");

    }

});

function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("open");
}

document.querySelectorAll("#navLinks a").forEach(function(link) {
    link.addEventListener("click", function() {
        document.getElementById("navLinks").classList.remove("open");
    });
});

document.addEventListener("click", function(e) {
    const navLinks = document.getElementById("navLinks");
    const hamburger = document.getElementById("hamburger");
    if (navLinks && hamburger && !navLinks.contains(e.target) && !hamburger.contains(e.target)) {
        navLinks.classList.remove("open");
    }
});