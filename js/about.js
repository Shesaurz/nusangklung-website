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
});