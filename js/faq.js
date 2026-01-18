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

            // FAQ toggle
            const questions = document.querySelectorAll(".faq-question");
            questions.forEach(q => {
                q.addEventListener("click", () => {
                    const answer = q.nextElementSibling;
                    questions.forEach(otherQ => {
            if (otherQ !== q) {
                otherQ.nextElementSibling.style.display = "none";
                }
            });

            answer.style.display = answer.style.display === "block" ? "none" : "block";
            });
    });
});

    fetch('footer.html')
        .then(res => res.text())
        .then(data => {
            document.getElementById('footer-placeholder').innerHTML = data;
        });

        // Angklung play
        const images = document.querySelectorAll(".event-img");
        const angklungAudio = new Audio("../sound/angklung.mp3");
        let currentIndex = 0;

        document.getElementById("playAngklung").addEventListener("click", () => {
            images[currentIndex].classList.remove("active");
            currentIndex = (currentIndex + 1) % images.length;
            images[currentIndex].classList.add("active");

            angklungAudio.currentTime = 0;
            angklungAudio.play();
        });
});