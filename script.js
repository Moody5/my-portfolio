
(function () {

    if (typeof emailjs !== "undefined") {
        emailjs.init({ publicKey: "-W4AXoa7l9_DnP7TC" });
    } else {
        console.error("EmailJS SDK failed to load — check the CDN script tag");
    }

const skill = [
    {name: "HTML5", progress: 90},
    {name: "CSS3", progress: 85},
    {name: "JavaScript", progress: 70},
    {name: "Resposive Design", progress: 80}
]
const tools = ["HTML5", "CSS3", "JavaScript", "Git", "GitHub"];
const project = [
    {projectHead: "GadjetRush", category: "E-commerce", note: "An online phone store featuring product listings, search, brand filters, shopping cart and checkout.", liveDemo: "https://gadgetrush-store.vercel.app", sourceCode: "https://github.com/Moody5/GADGETRUSH", img: "images/gadgetrush.jpg", tech: ["HTML", "CSS", "JavaScript"]},
    {projectHead: "NeuralCloud", category: "AI Platform", note: "A futuristic AI cloud platform concept with authentication, dashboard and GPU resource management.", liveDemo: "https://ai-cloud-platform-miih.onrender.com", sourceCode: "https://github.com/Moody5/ai-cloud-platform", sourceBroken: "true", img: "images/aicloud.jpg", tech: ["HTML", "CSS", "JavaScript"]},
    {projectHead: "Developer Portfolio", category: "Personal Website", note: "A modern personal porfolio showcasing my skills, projects and web development journey.",liveDemo: "https://developer-portfolio-beige-kappa.vercel.app/", sourceCode: "https://github.com/Moody5/my-portfolio", img: "images/portfolio.png", tech: ["HTML", "CSS", "JavaScript"]}
]

function skillShow(){
const skillContainer = document.getElementById('skill-container');
const toolsContainer = document.getElementById('tools-container');
toolsContainer.innerHTML = "";
skillContainer.innerHTML = "";
skill.forEach(skill => {
    const div = document.createElement('div');
    div.classList.add('skill-card');
    div.innerHTML = `<div class="skill-info">
                        <h3>${skill.name}</h3>
                        <span>${skill.progress}%</span>
                    </div>
                    <div class="skill-bar">
                        <div class="skill-progress" style="width:${skill.progress}%"></div>
                    </div>`
                    
                    skillContainer.appendChild(div);
});
tools.forEach(tools => {
    const div = document.createElement('div');
    div.classList.add('tool-card');
    div.textContent = tools;
    toolsContainer.appendChild(div);
})
}
function projectsShow(){
    const projectsContainer = document.getElementById('projects-container');
    projectsContainer.innerHTML = "";
   project.forEach(project => {
    const div = document.createElement('div');
    div.classList.add('project-card');

    const sourceLink = project.sourceBroken
        ? `<a href="#" class="disabled-link" title="Source code currently unavailable">Source Code</a>`
        : project.sourceCode
            ? `<a href="${project.sourceCode}" target="_blank">Source Code</a>`
            : "";

    div.innerHTML = `
        <div class="project-image"><img src="${project.img}" alt="" width="600" height="400" loading="lazy" decoding="async"></div>
        <div class="project-content">
            <span class="project-category">${project.category}</span>
            <h3>${project.projectHead}</h3>
            <p>${project.note}</p>
            <div class="project-tech">
                <span>${project.tech[0]}</span>
                <span>${project.tech[1]}</span>
                <span>${project.tech[2]}</span>
            </div>
            <div class="project-links">
                <a href="${project.liveDemo}" target="_blank">Live Demo</a>
                ${sourceLink}
            </div>
        </div>`;

    projectsContainer.appendChild(div);
});
}
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
})
document.querySelectorAll('nav div ul li a').forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
    })
})

const sections = document.querySelectorAll("main section");
const navigationLinks = document.querySelectorAll("nav div ul li a");
window.addEventListener("scroll", function () {
    let currentSection ="";
    sections.forEach(function(section) {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        if (window.scrollY >= sectionTop - 150) {
            currentSection = section.getAttribute("id");
        }
    })
    navigationLinks.forEach(function(link) {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
});

// Contact Form - EmailJS Integration

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const submitButton = contactForm.querySelector('button[type="submit"]');

contactForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // Validate empty fields
    if (!name || !email || !subject || !message) {
        formStatus.textContent = "Please complete all fields.";
        return;
    }

    // Validate email format
    if (!document.getElementById("email").checkValidity()) {
        formStatus.textContent = "Please enter a valid email address.";
        return;
    }

    // Prevent multiple submissions
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    formStatus.textContent = "";

    try {
        const response = await emailjs.send(
            "service_hqr0geo",
            "template_uhbj5gj",
            {
                from_name: name,
                reply_to: email,
                subject: subject,
                message: message
            }
        );

        console.log("Email sent successfully:", response);

        formStatus.textContent = "✔️ Your message has been sent successfully!";
        formStatus.className = "success";
        contactForm.reset();

    } catch (error) {
        console.error("EmailJS Error:", error);

        formStatus.textContent =
            "✖️ Sorry, your message could not be sent. Please try again.";
            formStatus.className = "error";

    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Send Message →";
    }
});
//scrol reveal animation
const revealElements = document.querySelectorAll(
    ".about-content, .about-image, .skill-card, .tool-card, .project-card, .contact-heading, .contact-info, .contact-form"
);
const revealObserver = new IntersectionObserver(function(entries, observer) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});
revealElements.forEach(function(element) {
    element.classList.add("reveal");
    revealObserver.observe(element);
});
//back to top button
const backToTop = document.getElementById("back-to-top");
window.addEventListener("scroll", function() {
    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else { backToTop.classList.remove("show");}
});
backToTop.addEventListener("click", function(){
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
//custom cursor glow
const cursorGlow = document.querySelector(".cursor-glow");
document.addEventListener("mousemove", function (event){
    cursorGlow.style.left = event.clientX + "px";
    cursorGlow.style.top = event.clientY + "px";
    console.log("hi");
});

projectsShow()
skillShow()
})();
