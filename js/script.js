const menuButton = document.getElementById("menuButton");
const headerNav = document.getElementById("headerNav");

menuButton.addEventListener("click", function () {
    const isOpen = headerNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen);
});

headerNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        headerNav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
    });
});
// 花びらをページの一番下まで表示する
function setPetalsHeight() {
    const petals = document.querySelector(".petals");

    if (petals) {
        petals.style.height = document.documentElement.scrollHeight + "px";
    }
}

window.addEventListener("load", setPetalsHeight);
window.addEventListener("resize", setPetalsHeight);

/* Skill：スクロールしたら登場 */
document.addEventListener("DOMContentLoaded", () => {
    const skillSection = document.querySelector(".skill-section");

    if (!skillSection) return;

    const observer = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.2,
        },
    );

    observer.observe(skillSection);
});

/* Contact：入るたびにロゴと文章が登場 */
document.addEventListener("DOMContentLoaded", () => {
    const contactItems = document.querySelectorAll(
        ".contact-logo, .contact-content p",
    );

    if (!contactItems.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                } else {
                    entry.target.classList.remove("is-visible");
                }
            });
        },
        {
            threshold: 0.1,
        },
    );

    contactItems.forEach((item) => {
        observer.observe(item);
    });
});
