document.addEventListener("DOMContentLoaded", () => {
    const faders = document.querySelectorAll(".fade-in");

    const appearOptions = {
        threshold: 0.1, 
        rootMargin: "0px 0px -50px 0px" 
    };

    const appearOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target); 
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });
    
    fetch('header.html')
        .then(res => res.text())
        .then(data => {
            document.getElementById('header-placeholder').innerHTML = data;

            // Active nav
            const currentPage = window.location.pathname.split("/").pop();
            const navMap = {
                "index.html": "homeBtn",
                "about.html": "aboutBtn",
                "performance.html": "performanceBtn",
                "faq.html": "faqBtn"
            };

            if (navMap[currentPage]) {
                const activeBtn = document.getElementById(navMap[currentPage]);
                if (activeBtn) activeBtn.classList.add("active");
            }

            // Navigation buttons
            const links = {
                homeBtn: "index.html",
                aboutBtn: "about.html",
                performanceBtn: "performance.html",
                faqBtn: "faq.html"
            };

            Object.keys(links).forEach(id => {
                const btn = document.getElementById(id);
                if (btn) {
                    btn.addEventListener("click", () => {
                        window.location.href = links[id];
                    });
                }
            });
        });

    fetch('footer.html')
        .then(res => res.text())
        .then(data => {
            document.getElementById('footer-placeholder').innerHTML = data;
        });

        document.querySelectorAll(".h2-info").forEach(title => {
            title.addEventListener("click", (e) => {
                const card = title.closest(".events-card");
                card.classList.toggle("active");
            });
        });

        document.querySelectorAll(".card-back").forEach(back => {
            back.addEventListener("click", () => {
                const card = back.closest(".events-card");
                card.classList.remove("active");
            });
        });
    });

// Slogan 
document.addEventListener("DOMContentLoaded", () => {
    const sloganSection = document.querySelector(".slogan-section");
    const images = sloganSection.querySelectorAll(".slogan-img");
    let index = 0;

    images.forEach((img, i) => {
        img.style.display = i === 0 ? "block" : "none";
    });

    setInterval(() => {
        images[index].style.display = "none"; 
        index = (index + 1) % images.length;  
        images[index].style.display = "block"; 
    }, 5000); 
});

// Image slider
document.addEventListener("click", (e) => {
    if (!e.target.classList.contains("img-btn")) return;

    const container = e.target.closest(".event-image");
    if (!container) return;

    const images = container.querySelectorAll(".event-img");
    let index = parseInt(container.dataset.index) || 0;

    index = e.target.classList.contains("next")
        ? (index + 1) % images.length
        : (index - 1 + images.length) % images.length;

    images.forEach(img => img.classList.remove("active"));
    images[index].classList.add("active");

    container.dataset.index = index;
});