document.addEventListener("DOMContentLoaded", () => {

    const sections =
        document.querySelectorAll(".page-section");

    const navLinks =
        document.querySelectorAll(".nav-links a");

    const menuBtn =
        document.getElementById("menuBtn");

    const navLinksContainer =
        document.getElementById("navLinks");

    const sectionButtons =
        document.querySelectorAll("[data-section]");


    /* =====================================================
       SHOW SECTION
       ===================================================== */

    function showSection(sectionId) {

        const targetSection =
            document.getElementById(sectionId);

        if (!targetSection) {
            return;
        }


        sections.forEach(section => {

            section.classList.remove(
                "active-section"
            );

        });


        targetSection.classList.add(
            "active-section"
        );


        navLinks.forEach(link => {

            link.classList.remove("active");

            if (
                link.dataset.section ===
                sectionId
            ) {

                link.classList.add("active");

            }

        });


        if (navLinksContainer) {

            navLinksContainer.classList.remove(
                "active"
            );

        }

        if (menuBtn) {

            menuBtn.textContent = "☰";

            menuBtn.setAttribute(
                "aria-label",
                "Open Menu"
            );

        }


        history.replaceState(
            null,
            "",
            `#${sectionId}`
        );


        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    /* =====================================================
       NAVIGATION + BUTTONS
       ===================================================== */

    sectionButtons.forEach(button => {

        button.addEventListener(
            "click",
            event => {

                const sectionId =
                    button.dataset.section;

                if (!sectionId) {
                    return;
                }

                event.preventDefault();

                showSection(sectionId);

            }
        );

    });


    /* =====================================================
       STARTING SECTION
       ===================================================== */

    const startingSection =
        window.location.hash.replace("#", "");

    if (
        startingSection &&
        document.getElementById(startingSection)
    ) {

        showSection(startingSection);

    } else {

        showSection("home");

    }


    /* =====================================================
       MOBILE MENU
       ===================================================== */

    if (
        menuBtn &&
        navLinksContainer
    ) {

        menuBtn.addEventListener(
            "click",
            () => {

                navLinksContainer.classList.toggle(
                    "active"
                );

                const isOpen =
                    navLinksContainer.classList.contains(
                        "active"
                    );

                menuBtn.textContent =
                    isOpen ? "✕" : "☰";

                menuBtn.setAttribute(
                    "aria-label",
                    isOpen
                        ? "Close Menu"
                        : "Open Menu"
                );

            }
        );

    }


    /* =====================================================
       CLOSE MENU OUTSIDE
       ===================================================== */

    document.addEventListener(
        "click",
        event => {

            if (
                !navLinksContainer ||
                !menuBtn
            ) {
                return;
            }

            const clickedInsideMenu =
                navLinksContainer.contains(
                    event.target
                );

            const clickedMenuButton =
                menuBtn.contains(
                    event.target
                );

            if (
                !clickedInsideMenu &&
                !clickedMenuButton
            ) {

                navLinksContainer.classList.remove(
                    "active"
                );

                menuBtn.textContent = "☰";

                menuBtn.setAttribute(
                    "aria-label",
                    "Open Menu"
                );

            }

        }
    );


    /* =====================================================
       ESCAPE KEY
       ===================================================== */

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape"
            ) {

                if (navLinksContainer) {

                    navLinksContainer.classList.remove(
                        "active"
                    );

                }

                if (menuBtn) {

                    menuBtn.textContent = "☰";

                    menuBtn.setAttribute(
                        "aria-label",
                        "Open Menu"
                    );

                }

            }

        }
    );


    /* =====================================================
       FOOTER YEAR
       ===================================================== */

    const yearElement =
        document.getElementById("year");

    if (yearElement) {

        yearElement.textContent =
            new Date().getFullYear();

    }


    /* =====================================================
       DISABLED PROJECT LINKS
       ===================================================== */

    const disabledLinks =
        document.querySelectorAll(
            ".project-link.disabled"
        );

    disabledLinks.forEach(link => {

        link.addEventListener(
            "click",
            event => {

                event.preventDefault();

            }
        );

    });


    /* =====================================================
       CONTACT QUERY FORM
       ===================================================== */

    const queryForm =
        document.getElementById("queryForm");

    if (queryForm) {

        queryForm.addEventListener(
            "submit",
            event => {

                event.preventDefault();


                const name =
                    document
                        .getElementById("name")
                        .value
                        .trim();

                const email =
                    document
                        .getElementById("email")
                        .value
                        .trim();

                const query =
                    document
                        .getElementById("query")
                        .value
                        .trim();


                if (
                    !name ||
                    !email ||
                    !query
                ) {

                    alert(
                        "Please fill in all fields."
                    );

                    return;

                }


                const subject =
                    encodeURIComponent(
                        `Portfolio Query from ${name}`
                    );


                const body =
                    encodeURIComponent(
                        `Hello Aditya,\n\n` +
                        `You received a new query from your portfolio.\n\n` +
                        `Name: ${name}\n` +
                        `Email: ${email}\n\n` +
                        `Query:\n${query}\n\n` +
                        `--------------------------\n` +
                        `Sent from Aditya's Portfolio`
                    );


                window.location.href =
                    `mailto:adityadeshmukh124790@gmail.com` +
                    `?subject=${subject}` +
                    `&body=${body}`;

            }
        );

    }


    /* =====================================================
       CONSOLE
       ===================================================== */

    console.log(
        "Aditya Portfolio loaded successfully."
    );

});