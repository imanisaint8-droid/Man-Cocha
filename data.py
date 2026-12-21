# data.py
from datetime import datetime

PHOTO_MANAGER_CONFIG = {
    "enabled": False,
    "upload_folder": "static/uploads/profile",
    "metadata_file": "profile_photos.json",
}

SITE_CONFIG = {
    "brand_name": "MAN COCHA",
    "brand_short": "MC",
    "logo_path": "images/logo.png",
    "availability": "Available for Freelance Projects",
    "seo": {
        "title": "MAN COCHA | Freelance Web Developer",
        "description": (
            "Freelance Web Developer helping individuals, startups, and businesses "
            "build fast, modern, and responsive websites."
        ),
        "keywords": "Web Developer, Freelance Web Design, Python, Flask, HTML, CSS, JavaScript",
    },
    "nav_links": [
        {"label": "Home", "href": "#home"},
        {"label": "About", "href": "#about"},
        {"label": "Skills", "href": "#skills"},
        {"label": "Projects", "href": "#projects"},
        {"label": "Services", "href": "#services"},
        {"label": "Contact", "href": "#contact"},
    ],
}

HERO_DATA = {
    "headline": "Make Your Business Look BIG.",
    "subheadline": "Website inayokuunganisha na wateja wako wa Uhakika",
    "primary_cta": {"label": "EXPLORE MY WORK", "href": "#projects"},
    "secondary_cta": {"label": "LET'S BUILD TOGETHER", "href": "#contact"},
}

ABOUT_DATA = {
    "eyebrow": "ABOUT ME",
    "title": "Turning Ideas Into Clean, Reliable Digital Experiences.",
    "default_photos": [
        {
            "id": "default-1",
            "src": "",
            "caption": "Man Cocha — Freelance Web Developer",
            "tag": "01 · Intro",
        },
        {
            "id": "default-2",
            "src": "",
            "caption": "Building Clean, Responsive Interfaces",
            "tag": "02 · Craft",
        },
        {
            "id": "default-3",
            "src": "",
            "caption": "Turning Business Visions Into Reality",
            "tag": "03 · Focus",
        },
    ],
    "paragraphs": [
        (
            "Hello! I'm the developer behind MAN COCHA—a freelance web developer "
            "who enjoys building practical, visually engaging digital solutions "
            "for individuals, startups, and growing businesses."
        ),
        (
            "My approach to web development centers on clarity, responsiveness, "
            "and clean structure. Every line of code is written with usability, "
            "speed, and long-term maintainability in mind so your website works "
            "seamlessly on desktop, tablet, and mobile devices."
        ),
        (
            "Driven by curiosity and a genuine passion for technology and "
            "problem-solving, I continuously sharpen my programming skills and "
            "explore modern tools to deliver better results on every project."
        ),
    ],
    "pillars": [
        {"title": "Clean Architecture", "desc": "Organized, maintainable HTML, CSS, JS, and Flask code."},
        {"title": "Mobile-First Design", "desc": "Layouts crafted to look sharp on every screen size."},
        {"title": "Continuous Growth", "desc": "Always learning and refining modern web practices."},
    ],
}

SKILLS_DATA = [
    {
        "category": "Frontend",
        "subtitle": "Crafting responsive, accessible user interfaces",
        "accent": "blue",
        "items": [
            {"name": "HTML", "role": "Semantic Markup & SEO"},
            {"name": "CSS", "role": "Responsive Layouts & Animations"},
            {"name": "JavaScript", "role": "Interactive UI & DOM Logic"},
        ],
    },
    {
        "category": "Backend",
        "subtitle": "Building reliable server logic and dynamic routes",
        "accent": "red",
        "items": [
            {"name": "Python", "role": "Clean Server-Side Logic"},
            {"name": "Flask", "role": "Lightweight Web Applications"},
        ],
    },
    {
        "category": "Tools",
        "subtitle": "Streamlining workflow and version control",
        "accent": "gold",
        "items": [
            {"name": "Git", "role": "Version Control"},
            {"name": "GitHub", "role": "Code Hosting & Collaboration"},
            {"name": "VS Code", "role": "Development Environment"},
        ],
    },
]

PROJECTS_DATA = [
    {
        "title": "DUKA LA BIDHAA ONLINE",
        "description": (
            "Platform ya kuwakutanisha wateja na bidhaa"
            "Ongeza uwanda wa bidhaa zako zaidi ya ulipo tu!"
        ),
        "image": "images/projects/project1.png",
        "tech": ["Mfanyabiashara", "Bidhaa", "Mteja"],
        "live_url": "#contact",
    },
    {
        "title": "OFISI YAKO KILA WAKATI",
        "description": (
            "Maelezo ya Huduma zako wakati wote kwa Mteja"
            "Ongeza uaminifu kama Mtoa Huduma"
        ),
        "image": "images/projects/project2.png",
        "tech": ["Appointments", "Availability", "Maelekezo"],
        "live_url": "#contact",
    },
    {
        "title": "UNGANA NA WATEJA WAKO",
        "description": (
            "Urahisi wa wateja wa Uhakika kukupata"
            "Fanya Biashara ikue haraka"
        ),
        "image": "images/projects/project3.png",
        "tech": ["Easy Access", "Malipo Direct", "Good Marketing"],
        "live_url": "#contact",
    },
]

SERVICES_DATA = [
    {
        "title": "Business Website Development",
        "description": (
            "Professional websites tailored to showcase your brand, build trust "
            "with customers, and turn visitors into genuine inquiries."
        ),
        "icon": "building",
    },
    {
        "title": "Portfolio Website Development",
        "description": (
            "Personal brand websites built for creatives, professionals, and "
            "consultants who want their work presented with clarity and style."
        ),
        "icon": "user",
    },
    {
        "title": "Landing Page Design",
        "description": (
            "Focused, high-converting single-page experiences designed for "
            "campaigns, product launches, and lead generation."
        ),
        "icon": "rocket",
    },
    {
        "title": "E-commerce Website Development",
        "description": (
            "Clean, intuitive online storefronts structured to showcase products "
            "effectively and make browsing seamless across devices."
        ),
        "icon": "shopping-cart",
    },
    {
        "title": "Website Redesign",
        "description": (
            "Modernizing outdated websites with improved visual hierarchy, "
            "mobile responsiveness, speed, and better user experience."
        ),
        "icon": "hand",
    },
    {
        "title": "Website Maintenance & Support",
        "description": (
            "Ongoing updates, content edits, layout fixes, and performance "
            "checks to keep your website running smoothly."
        ),
        "icon": "shield",
    },
]

PROCESS_DATA = [
    {"step": "01", "title": "Discovery", "description": "Understanding the client's idea and goals."},
    {"step": "02", "title": "Planning", "description": "Structuring the website and its features."},
    {"step": "03", "title": "Design", "description": "Creating the visual experience."},
    {"step": "04", "title": "Development", "description": "Building and testing the website."},
    {"step": "05", "title": "Launch", "description": "Making the website publicly accessible."},
]

CONTACT_DATA = {
    "headline": "Una Vision ya Biashara yako?, LETS MAKE IT REAL!.",
    "subtitle": (
        "Tell me about your project, timeline, or idea—and let's craft a website "
        "that represents your business at its best."
    ),
    "email": "mandeveloper17@gmail.com",
    "whatsapp_number": "255725373572",
    "whatsapp_prefill": "Habari Man Cocha! Ningependa tuzungumzie mradi wa website.",
    "location": "Tanzania · Available Worldwide",
    "socials": [
        {"name": "GitHub", "url": "https://github.com/imanisaint8-droid"},
        {"name": "LinkedIn", "url": "https://linkedin.com/in/imani-saint8e"},
        {"name": "Instagram", "url": "https://instagram.com/man_cocha.22"},
    ],
    "project_types": [
        "Business Website Development",
        "Portfolio Website Development",
        "Landing Page Design",
        "E-commerce Website Development",
        "Website Redesign",
        "Website Maintenance",
        "Other / Custom Project",
    ],
}

FOOTER_DATA = {
    "description": (
        "Building modern, responsive, and reliable websites that connect "
        "ambitious businesses with the right customers."
    ),
    "year": datetime.now().year,
}
