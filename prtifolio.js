// Welcome message when page loads
window.onload = function () {
    console.log("Welcome to Johannes' Portfolio!");
};

// Contact form interaction
document.querySelector("form").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;

    if(name === ""){
        alert("Please enter your name before submitting.");
    } else {
        alert("Thank you " + name + "! Your message has been sent.");
        document.querySelector("form").reset();
    }
});


// Smooth scrolling for navbar links
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();

        let target = document.querySelector(this.getAttribute("href"));

        window.scrollTo({
            top: target.offsetTop - 70,
            behavior: "smooth"
        });
    });
});


// Highlight navbar link when scrolling
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});


// Simple hover animation for cards
const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "scale(1.05)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "scale(1)";
    });
});
// CONTACT BUTTON
document.getElementById("contactBtn").addEventListener("click", function() {

document.getElementById("contact").scrollIntoView({
behavior: "smooth"
});

});


// SKILLS BUTTON
document.getElementById("skillsBtn").addEventListener("click", function() {

document.getElementById("skills").scrollIntoView({
behavior: "smooth"
});

});


// DOWNLOAD CV BUTTON
document.getElementById("cvBtn").addEventListener("click", function() {

alert("Your CV will download soon!");

window.open("cv.pdf");

});