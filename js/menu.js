/* =========================================================
   menu.js — single source of truth for the nav bar and
   footer that appear on every page.

   Each HTML page only needs two empty mount points:
     <div id="site-nav"></div>   (right after <body>)
     <div id="site-footer"></div> (right before the closing
                                    </body>, after the content)

   The script auto-detects whether the current page lives at
   the site root or inside /projects/ and builds every link
   with the correct relative prefix, so the exact same markup
   works everywhere and paths never break on GitHub Pages.
   ========================================================= */

(function(){
    "use strict";

    var path = window.location.pathname.toLowerCase();
    var inProjects = path.indexOf("/projects/") !== -1;
    var root = inProjects ? "../" : "";

    var PROJECTS = [
        { label: "Quant Portfolio Optimization", href: "projects/quant_portfolio_optimization.html" },
        { label: "Credit Scoring Model", href: "projects/credit_scoring.html" },
        { label: "Advanced Trading Strategies", href: "projects/trading_strategies.html" },
        { label: "Mexico Crime Data Explorer", href: "projects/crime_explorer.html" }
    ];

    function navHTML(){
        var items = PROJECTS.map(function(p){
            return (
                '<div class="submenu-item">' +
                    '<img src="' + root + 'images/portfolio.png" alt="">' +
                    '<a href="' + root + p.href + '">' + p.label + '</a>' +
                '</div>'
            );
        }).join("");

        return (
            '<div class="menu-bar">' +
                '<button class="menu-toggle" id="menu-toggle" aria-label="Toggle navigation" aria-expanded="false" aria-controls="menu-links">' +
                    '<span></span><span></span><span></span>' +
                '</button>' +
            '</div>' +
            '<div class="menu-links" id="menu-links">' +
                '<a href="' + root + 'index.html">Home</a>' +
                '<a href="' + root + 'about.html">About</a>' +
                '<div class="submenu' + (inProjects ? ' active-parent' : '') + '">' +
                    '<a href="#" class="submenu-trigger" aria-haspopup="true" aria-expanded="false">Projects</a>' +
                    '<div class="submenu-items">' + items + '</div>' +
                '</div>' +
                '<div class="submenu contact-menu">' +
                    '<a href="#" class="submenu-trigger" aria-haspopup="true" aria-expanded="false">Contact</a>' +
                    '<div class="submenu-items">' +
                        '<div class="submenu-item">' +
                            '<img src="' + root + 'images/Tel.png" alt="">' +
                            '<a href="tel:+523312990677">+52 33 1299 0677</a>' +
                        '</div>' +
                        '<div class="submenu-item">' +
                            '<img src="' + root + 'images/correo.png" alt="">' +
                            '<a href="mailto:jose.melchor.soto@gmail.com">jose.melchor.soto@gmail.com</a>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
                '<a href="https://github.com/ppmelch" target="_blank" rel="noopener">GitHub</a>' +
            '</div>'
        );
    }

    function footerHTML(){
        return (
            '<div class="social-icons">' +
                '<a href="https://github.com/ppmelch" target="_blank" rel="noopener" aria-label="GitHub">' +
                    '<img src="' + root + 'images/github.png" alt="GitHub">' +
                '</a>' +
                '<a href="https://linkedin.com/in/ppmelch" target="_blank" rel="noopener" aria-label="LinkedIn">' +
                    '<img src="' + root + 'images/LK.png" alt="LinkedIn">' +
                '</a>' +
                '<a href="https://x.com/ppmelch_" target="_blank" rel="noopener" aria-label="X">' +
                    '<img src="' + root + 'images/X.png" alt="X">' +
                '</a>' +
                '<a href="mailto:jose.melchor.soto@gmail.com" aria-label="Email">' +
                    '<img src="' + root + 'images/correo.png" alt="Email">' +
                '</a>' +
            '</div>' +
            '<h5>&copy; 2026 José Armando Melchor Soto. All rights reserved.</h5>'
        );
    }

    var navMount = document.getElementById("site-nav");
    var footerMount = document.getElementById("site-footer");

    if (navMount){
        navMount.outerHTML = '<nav class="menu transparent" id="site-nav">' + navHTML() + '</nav>';
    }
    if (footerMount){
        footerMount.outerHTML = '<footer class="footer" id="site-footer">' + footerHTML() + '</footer>';
    }

    var menu = document.getElementById("site-nav");
    if (!menu) return;

    /* scroll state */
    function onScroll(){
        if (window.scrollY > 10){
            menu.classList.remove("transparent");
            menu.classList.add("scrolled");
        } else {
            menu.classList.remove("scrolled");
            menu.classList.add("transparent");
        }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    /* active link */
    var currentPage = window.location.pathname.split("/").pop() || "index.html";
    menu.querySelectorAll(".menu-links > a").forEach(function(link){
        var linkPage = link.getAttribute("href").split("/").pop();
        if (linkPage === currentPage){
            link.classList.add("active");
        }
    });

    /* mobile hamburger toggle */
    var toggle = document.getElementById("menu-toggle");
    var links = document.getElementById("menu-links");

    if (toggle && links){
        toggle.addEventListener("click", function(){
            var open = links.classList.toggle("open");
            toggle.setAttribute("aria-expanded", open ? "true" : "false");
        });

        links.querySelectorAll("a:not(.submenu-trigger)").forEach(function(link){
            link.addEventListener("click", function(){
                links.classList.remove("open");
                toggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    /* click-to-toggle submenus (works for touch and keyboard) */
    menu.querySelectorAll(".submenu-trigger").forEach(function(trigger){
        trigger.addEventListener("click", function(e){
            e.preventDefault();
            var submenu = trigger.closest(".submenu");
            var isOpen = submenu.classList.contains("open");

            menu.querySelectorAll(".submenu.open").forEach(function(s){
                s.classList.remove("open");
                s.querySelector(".submenu-trigger").setAttribute("aria-expanded", "false");
            });

            if (!isOpen){
                submenu.classList.add("open");
                trigger.setAttribute("aria-expanded", "true");
            }
        });
    });

    document.addEventListener("click", function(e){
        if (!menu.contains(e.target)){
            menu.querySelectorAll(".submenu.open").forEach(function(s){
                s.classList.remove("open");
                s.querySelector(".submenu-trigger").setAttribute("aria-expanded", "false");
            });
        }
    });
})();
