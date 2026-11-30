
/* =====================================
   01. PERSONAL INFORMATION
===================================== */

const personalInfo = {
    name: "Aireen Donayre Tabacon",
    email: "",
    linkedin: "",
    formEndpoint: ""
};


/* =====================================
   02. FUNNEL PROJECTS
===================================== */

const projects = [

    {
        id: 1,

        title: "PureBiome™ | Product Sales Funnel",

        category: "Health & Wellness",

        filters: ["health", "ecommerce"],

        desktop: "assets/images/funnel1-desktop.PNG",

        mobile: "assets/images/funnel1-mobile.PNG",

        description:
            "A responsive Dutch e-commerce sales funnel featuring product imagery, structured content, clear offer presentation, and mobile-friendly layouts.",

        tools: "Funnelish",

        objective:
            "Create a visually engaging product funnel tailored to the Dutch-speaking e-commerce market.",

        approach:
            "Combine consistent branding, product image galleries, organized content sections, prominent call-to-action buttons, and responsive layouts.",

        role:
            "Funnel Builder and Landing Page Designer",

        outcome:
            "Completed a product sales page with dedicated desktop and mobile layouts.",

        liveUrl: "https://www.elvagrace.com/purebiome/adv"
    },

    {
        id: 2,

        title: "Brighters | Custom-Coded Sales Funnel",

        category: "E-commerce & Gadgets",

        filters: ["ecommerce", "coding"],

        desktop: "assets/images/funnel2-desktop.PNG",

        mobile: "assets/images/funnel2-mobile.PNG",

        description:
            "A fully custom-coded e-commerce sales funnel built within Funnelish, tailored to the Finnish market with responsive layouts and interactive product sections.",

        tools: "Funnelish, HTML, CSS, JavaScript",

        objective:
            "Develop a professional, responsive product sales funnel with a clear purchasing journey for the Finnish market.",

        approach:
            "Built the funnel using custom code within Funnelish, incorporating product image galleries, bundle selection, pricing layouts, product comparisons, accordion sections, and mobile optimization.",

        role:
            "Funnel Builder, Front-End Developer, and Landing Page Designer",

        outcome:
            "Delivered a custom-coded, responsive e-commerce sales funnel with dedicated desktop and mobile layouts.",

        liveUrl: "https://offer.lovellabs.com/brighters/sp"
    },

    {
        id: 3,

        title: "Veneera™ | Product Sales Funnel",

        category: "Beauty & Personal Care",

        filters: ["beauty", "ecommerce"],

        desktop: "assets/images/funnel3-desktop.PNG",

        mobile: "assets/images/funnel3-mobile.PNG",

        description:
            "A responsive Polish e-commerce sales funnel built using Funnelish's visual builder, featuring engaging product visuals, structured content, and strategically placed call-to-action buttons.",

        tools: "Funnelish",

        objective:
            "Build a visually engaging and user-friendly product sales funnel tailored to the Polish e-commerce market.",

        approach:
            "Designed using Funnelish's drag-and-drop builder without custom coding, incorporating consistent branding, product benefit sections, customer review layouts, product bundles, pricing sections, and mobile optimization.",

        role:
            "Funnel Builder and Landing Page Designer",

        outcome:
            "Delivered a complete responsive product sales funnel with optimized desktop and mobile layouts.",

        liveUrl: "https://offer.mavella.pl/veneera/sp"
    }

];


/* =====================================
   03. HELPER FUNCTIONS
===================================== */

function escapeHTML(value) {

    return String(value ?? "").replace(
        /[&<>"']/g,
        character => ({

            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"

        })[character]
    );

}


function safeURL(value) {

    if (!value) return "";

    try {

        const url = new URL(value);

        if (
            url.protocol === "https:" ||
            url.protocol === "http:"
        ) {
            return url.href;
        }

    } catch {

        return "";

    }

    return "";

}


function handleMissingImages(root = document) {

    root.querySelectorAll("img").forEach(image => {

        if (image.dataset.errorHandled) return;

        image.dataset.errorHandled = "true";

        const showPlaceholder = () => {

            if (!image.isConnected) return;

            const placeholder = document.createElement("div");

            placeholder.className = "asset-placeholder";

            const content = document.createElement("div");

            const icon = document.createElement("i");

            icon.className = "fa-regular fa-image";

            const text = document.createElement("div");

            text.textContent =
                `Add image: ${image.getAttribute("src")}`;

            content.append(icon, text);

            placeholder.append(content);

            image.replaceWith(placeholder);

        };

        image.addEventListener("error", showPlaceholder, {
            once: true
        });

        if (image.complete && image.naturalWidth === 0) {
            showPlaceholder();
        }

    });

}


/* =====================================
   04. MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


function closeMenu() {

    navLinks.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute("aria-label", "Open navigation");

    menuToggle.innerHTML =
        '<i class="fa-solid fa-bars"></i>';

}


menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

    menuToggle.innerHTML = isOpen

        ? '<i class="fa-solid fa-xmark"></i>'

        : '<i class="fa-solid fa-bars"></i>';

});


document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", closeMenu);

});


document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeMenu();
    }

});


/* =====================================
   05. ACTIVE NAVIGATION WHILE SCROLLING
===================================== */

const navigationLinks =
    document.querySelectorAll(".nav-links a");

const navigationSections = [...navigationLinks]

    .map(link =>
        document.querySelector(link.getAttribute("href"))
    )

    .filter(Boolean);


function updateActiveNavigation() {

    let currentSection = "home";

    const sortedSections = [...navigationSections].sort(
        (a, b) => a.offsetTop - b.offsetTop
    );

    sortedSections.forEach(section => {

        if (window.scrollY >= section.offsetTop - 150) {

            currentSection = section.id;

        }

    });

    navigationLinks.forEach(link => {

        link.classList.toggle(

            "active",

            link.getAttribute("href") === `#${currentSection}`

        );

    });

}


window.addEventListener(
    "scroll",
    updateActiveNavigation,
    { passive: true }
);


/* =====================================
   05A. FUNNEL DEVICE MOCKUPS
===================================== */

function createDeviceMockup(project, device = "both") {

    return `

        <div class="device-mockup mode-${device}">

            <div class="mockup-laptop">

                <div class="mockup-laptop-frame">

                    <span class="mockup-camera"></span>

                    <div class="mockup-laptop-screen">

                        <img
                            src="${escapeHTML(project.desktop)}"
                            alt="${escapeHTML(project.title)} desktop preview"
                            loading="lazy"
                        >

                    </div>

                </div>

                <div class="mockup-laptop-base"></div>

            </div>

            <div class="mockup-phone">

                <div class="mockup-phone-screen">

                    <img
                        src="${escapeHTML(project.mobile)}"
                        alt="${escapeHTML(project.title)} mobile preview"
                        loading="lazy"
                    >

                </div>

                <span class="mockup-phone-notch"></span>

            </div>

        </div>

    `;

}


/* =====================================
   06. DISPLAY FUNNEL PROJECTS
   RESTORED SECTION
===================================== */

const funnelGrid = document.getElementById("funnelGrid");

const emptyMessage = document.getElementById("emptyMessage");


function renderProjects(filter = "all") {

    const filteredProjects = projects.filter(project =>

        filter === "all" ||
        project.filters.includes(filter)

    );

    if (emptyMessage) {

        emptyMessage.hidden = filteredProjects.length !== 0;

    }

    funnelGrid.innerHTML = filteredProjects.map(project => {

        const liveUrl = safeURL(project.liveUrl);

        return `

            <article class="funnel-card"
                     data-project="${project.id}">

                <div class="project-preview">

                    ${createDeviceMockup(project, "both")}

                </div>

                <div class="preview-switch">

                    <button class="device-btn active"
                            data-device="both"
                            aria-pressed="true">

                        <i class="fa-solid fa-laptop"></i>
                        Both

                    </button>

                    <button class="device-btn"
                            data-device="desktop"
                            aria-pressed="false">

                        <i class="fa-solid fa-desktop"></i>
                        Desktop

                    </button>

                    <button class="device-btn"
                            data-device="mobile"
                            aria-pressed="false">

                        <i class="fa-solid fa-mobile-screen"></i>
                        Mobile

                    </button>

                </div>

                <div class="project-info">

                    <h3>${escapeHTML(project.title)}</h3>

                    <span class="tag">
                        ${escapeHTML(project.category)}
                    </span>

                    <p>${escapeHTML(project.description)}</p>

                    <div class="project-tools">

                        <i class="fa-solid fa-code"></i>

                        ${escapeHTML(project.tools)}

                    </div>

                    <div class="project-actions">

                        <button class="btn btn-outline details-btn"
                                data-id="${project.id}">

                            View Details

                        </button>

                        ${liveUrl ? `

                            <a href="${escapeHTML(liveUrl)}"
                               target="_blank"
                               rel="noopener noreferrer"
                               class="btn btn-primary">

                                Visit Live Funnel

                                <i class="fa-solid fa-arrow-up-right-from-square"></i>

                            </a>

                        ` : ""}

                    </div>

                </div>

            </article>

        `;

    }).join("");

    handleMissingImages(funnelGrid);

}


// Display all funnel projects when the website loads.

renderProjects();


/* =====================================
   07. FUNNEL CATEGORY FILTERS
===================================== */

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(item => {

            item.classList.remove("active");

            item.setAttribute("aria-pressed", "false");

        });

        button.classList.add("active");

        button.setAttribute("aria-pressed", "true");

        renderProjects(button.dataset.filter);

    });

});


/* =====================================
   08. DESKTOP AND MOBILE PREVIEWS
===================================== */

funnelGrid.addEventListener("click", event => {

    const deviceButton = event.target.closest(".device-btn");

    const detailsButton = event.target.closest(".details-btn");


    // SWITCH BETWEEN BOTH, DESKTOP AND MOBILE

    if (deviceButton) {

        const card = deviceButton.closest(".funnel-card");

        const project = projects.find(item =>

            item.id === Number(card.dataset.project)

        );

        if (!project) return;

        const device = deviceButton.dataset.device;

        const preview = card.querySelector(".project-preview");

        preview.innerHTML = createDeviceMockup(project, device);


        card.querySelectorAll(".device-btn").forEach(button => {

            button.classList.remove("active");

            button.setAttribute("aria-pressed", "false");

        });


        deviceButton.classList.add("active");

        deviceButton.setAttribute("aria-pressed", "true");

        handleMissingImages(preview);

    }


    // OPEN PROJECT DETAILS

    if (detailsButton) {

        const project = projects.find(item =>

            item.id === Number(detailsButton.dataset.id)

        );

        if (project) {

            openProjectDetails(project);

        }

    }

});


/* =====================================
   09. PROJECT DETAILS MODAL
===================================== */

const modal = document.getElementById("projectModal");

const modalContent = document.getElementById("modalContent");

const closeModalButton = document.getElementById("closeModal");


function openModal(content) {

    modalContent.innerHTML = content;

    handleMissingImages(modalContent);

    if (!modal.open) {
        modal.showModal();
    }

    document.body.classList.add("modal-open");

    modal.scrollTop = 0;

}


function openProjectDetails(project) {

    const liveUrl = safeURL(project.liveUrl);

    openModal(`

        <span class="section-label">
            FUNNEL PROJECT
        </span>

        <h2>${escapeHTML(project.title)}</h2>

        <span class="tag">
            ${escapeHTML(project.category)}
        </span>

        <h3>The Objective</h3>

        <p>${escapeHTML(project.objective)}</p>

        <h3>My Approach</h3>

        <p>${escapeHTML(project.approach)}</p>

        <h3>My Role</h3>

        <p>${escapeHTML(project.role)}</p>

        <h3>Tools & Technologies</h3>

        <p>${escapeHTML(project.tools)}</p>

        <h3>The Outcome</h3>

        <p>${escapeHTML(project.outcome)}</p>

        <h3>Full Desktop Design</h3>

        <img class="modal-image"
             src="${escapeHTML(project.desktop)}"
             alt="${escapeHTML(project.title)} full desktop design">

        <h3>Full Mobile Design</h3>

        <img class="modal-image mobile-full"
             src="${escapeHTML(project.mobile)}"
             alt="${escapeHTML(project.title)} full mobile design">

        ${liveUrl ? `

            <a href="${escapeHTML(liveUrl)}"
               target="_blank"
               rel="noopener noreferrer"
               class="btn btn-primary"
               style="margin-top: 25px">

                Visit Live Funnel

                <i class="fa-solid fa-arrow-up-right-from-square"></i>

            </a>

        ` : ""}

    `);

}


closeModalButton.addEventListener("click", () => {

    modal.close();

});


modal.addEventListener("click", event => {

    if (event.target === modal) {

        const rect = modal.getBoundingClientRect();

        const outside =

            event.clientX < rect.left ||

            event.clientX > rect.right ||

            event.clientY < rect.top ||

            event.clientY > rect.bottom;

        if (outside) modal.close();

    }

});


modal.addEventListener("close", () => {

    document.body.classList.remove("modal-open");

});


/* =====================================
   10. GRAPHIC DESIGN FULLSCREEN PREVIEW
===================================== */

document.querySelectorAll(".graphic-image").forEach(button => {

    button.addEventListener("click", () => {

        openModal(`

            <span class="section-label">
                GRAPHIC DESIGN
            </span>

            <h2>${escapeHTML(button.dataset.title)}</h2>

            <img class="modal-image graphic-full"
                 src="${escapeHTML(button.dataset.image)}"
                 alt="${escapeHTML(button.dataset.title)}">

        `);

    });

});


/* =====================================
   11. INTERACTIVE CODE EDITOR
===================================== */

const codeSamples = {

    html: `<section class="hero">
  <div class="container">
    <h1>Turn Visitors
      Into Customers</h1>

    <p>Responsive Landing Page</p>

    <a href="#funnels"
       class="btn">
      View Projects
    </a>
  </div>
</section>`,

    css: `.hero {
  display: flex;
  align-items: center;
  min-height: 100vh;
  background: #0e101c;
  color: #ffffff;
}

.btn {
  background: #f4b6d2;
  border-radius: 8px;
  padding: 12px 24px;
}`

};


const codeDisplay = document.getElementById("codeDisplay");

codeDisplay.textContent = codeSamples.html;


document.querySelectorAll(".editor-tab").forEach(tab => {

    tab.addEventListener("click", () => {

        document.querySelectorAll(".editor-tab").forEach(item => {

            item.classList.remove("active");

        });

        tab.classList.add("active");

        codeDisplay.textContent = codeSamples[tab.dataset.code];

    });

});


/* =====================================
   12. CUSTOMER SERVICE PRACTICE
===================================== */

const scenarios = [

    {
        customer:
            "Hi! Can you check the status of my order? I haven't received an update yet.",

        agent:
            "Hi! I'd be happy to help. Could you please provide your order number? I'll check the status and provide an update as soon as possible. Thank you for your patience!"
    },

    {
        customer:
            "I received the wrong product. This isn't what I ordered.",

        agent:
            "I'm sorry to hear that! Could you please share your order number and a photo of the item you received? I'll review the details and help you with the available resolution options."
    },

    {
        customer:
            "I'm having trouble completing my checkout. Can you help?",

        agent:
            "Of course! I'm happy to guide you. First, open your shopping cart and select Checkout. Enter your shipping details, choose an available payment method, and review your order before confirming. Please let me know which step you're having trouble with."
    }

];


const chatMessages = document.getElementById("chatMessages");


function renderScenario(index) {

    const scenario = scenarios[index];

    if (!scenario) return;

    chatMessages.innerHTML = `

        <div class="chat-bubble chat-customer">

            <small>Customer</small>

            ${escapeHTML(scenario.customer)}

        </div>

        <div class="chat-bubble chat-agent">

            <small>My Support Response</small>

            ${escapeHTML(scenario.agent)}

        </div>

    `;

}


renderScenario(0);


document.querySelectorAll(".scenario-btn").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".scenario-btn").forEach(item => {

            item.classList.remove("active");

            item.setAttribute("aria-pressed", "false");

        });

        button.classList.add("active");

        button.setAttribute("aria-pressed", "true");

        renderScenario(Number(button.dataset.scenario));

    });

});


/* =====================================
   13. CONTACT INFORMATION
===================================== */

const emailLink = document.getElementById("emailLink");

const emailText = document.getElementById("emailText");

const linkedinLink = document.getElementById("linkedinLink");


if (personalInfo.email) {

    emailText.textContent = personalInfo.email;

    emailLink.href = `mailto:${personalInfo.email}`;

} else {

    emailLink.hidden = true;

}


const linkedinURL = safeURL(personalInfo.linkedin);


if (linkedinURL) {

    linkedinLink.href = linkedinURL;

} else {

    linkedinLink.hidden = true;

}


/* =====================================
   14. DIRECT CONTACT FUNCTIONALITY
===================================== */

const copyDiscordButton =
    document.getElementById("copyDiscord");

const discordStatus =
    document.getElementById("discordStatus");

const discordUsername = "aireen_24";

let discordCopyTimer;


if (copyDiscordButton && discordStatus) {

    copyDiscordButton.addEventListener(
        "click",
        async () => {

            clearTimeout(discordCopyTimer);

            try {

                await navigator.clipboard.writeText(
                    discordUsername
                );

                copyDiscordButton.innerHTML = `
                    <i class="fa-solid fa-check"></i>
                    <span>Username Copied!</span>
                `;

                discordStatus.textContent =
                    "Discord username copied. Open Discord and add me as a friend.";

            } catch (error) {

                discordStatus.textContent =
                    "Please copy my Discord username manually: "
                    + discordUsername;

            }

            discordCopyTimer = setTimeout(() => {

                copyDiscordButton.innerHTML = `
                    <i class="fa-regular fa-copy"></i>
                    <span>Copy Discord Username</span>
                `;

                discordStatus.textContent = "";

            }, 5000);

        }
    );

}


/* =====================================
   15. SCROLL REVEAL ANIMATION
===================================== */

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


if (
    "IntersectionObserver" in window &&
    !reducedMotion
) {

    const revealElements = document.querySelectorAll(

        ".section-heading, " +

        ".creative-panel, " +

        ".about-content, " +

        ".profile-wrapper, " +

        ".development-intro, " +

        ".code-editor, " +

        ".browser-preview, " +

        ".skill-card, " +

        ".why-card, " +

        ".support-panel, " +

        ".chat-panel"

    );


    const revealObserver = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    revealObserver.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.08
        }

    );


    revealElements.forEach(element => {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

}


/* =====================================
   16. AUTOMATIC VIDEO PLAYBACK
===================================== */

const videos = document.querySelectorAll("video");

videos.forEach(video => {

    video.autoplay = true;

    video.muted = true;

    video.loop = true;

    video.playsInline = true;

    video.controls = false;

    video.play().catch(error => {

        console.log("Autoplay unavailable:", error);

    });

});


/* =====================================
   17. FOOTER YEAR AND INITIALIZATION
===================================== */

document.getElementById("year").textContent =
    new Date().getFullYear();

handleMissingImages();

updateActiveNavigation();


/* =====================================
   END OF JAVASCRIPT
===================================== */
