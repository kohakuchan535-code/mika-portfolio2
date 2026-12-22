// ハンバーガーメニュー
const menuButton = document.getElementById("menuButton");
const siteNav = document.getElementById("siteNav");

if (menuButton && siteNav) {
    // メニューを開閉
    menuButton.addEventListener("click", () => {
        const isOpen = siteNav.classList.toggle("active");

        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "メニューを閉じる" : "メニューを開く",
        );
    });

    // メニュー内のリンクを押したら閉じる
    siteNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            siteNav.classList.remove("active");

            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "メニューを開く");
        });
    });
}

// スクロール時のふわっと表示
const revealItems = document.querySelectorAll(
    ".sab-left, .sab-rigth, .cofee-left, .cofee-item",
);

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.2,
        },
    );

    revealItems.forEach((item) => {
        item.classList.add("reveal");
        observer.observe(item);
    });
} else {
    revealItems.forEach((item) => {
        item.classList.add("show");
    });
}
