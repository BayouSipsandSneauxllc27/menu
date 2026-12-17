
const sections = document.querySelectorAll(
    "#menu-content section"
);

const navLinks = document.querySelectorAll(
    ".menu-navigation a"
);

function updateNavigation() {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 150) {
            current = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + current
        );
    });
}

window.addEventListener("scroll", updateNavigation, {
    passive: true
});

window.addEventListener("resize", updateNavigation);

updateNavigation();
