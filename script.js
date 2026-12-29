
/* =====================================================
   UNIVERSAL GLOBAL ENCYCLOPEDIA (UGE)
   COMPLETE MAIN JAVASCRIPT
   UGE × UGDC DIGITAL ECOSYSTEM
===================================================== */


/* =====================================================
   1. WEBSITE SEARCH
===================================================== */

function searchWebsite() {

    const input = document.getElementById("searchInput");
    const result = document.getElementById("searchResult");

    if (!input || !result) return;

    const keyword = input.value.toLowerCase().trim();

    const sections = document.querySelectorAll("main section");

    if (!keyword) {
        result.innerText = "Please enter something to search.";
        return;
    }

    let found = false;

    sections.forEach(function(section) {

        const text = section.innerText.toLowerCase();

        if (text.includes(keyword)) {

            section.scrollIntoView({
                behavior: "smooth"
            });

            found = true;
        }

    });

    result.innerText = found
        ? "Information found!"
        : "No information found. Try another keyword.";

}


/* =====================================================
   2. LANGUAGE TRANSLATIONS
===================================================== */

const translations = {

    en: {
        tagline: "Knowledge for Everyone",
        home: "Home",
        education: "Education",
        business: "Business",
        technology: "Technology",
        about: "About",
        articles: "Articles",
        welcome: "Welcome to Universal Global Encyclopedia",
        search: "Search",
        description: "Explore knowledge, science, technology and humanity."
    },

    ny: {
        tagline: "Chidziwitso kwa Aliyense",
        home: "Kunyumba",
        education: "Maphunziro",
        business: "Bizinesi",
        technology: "Ukadaulo",
        about: "Zokhudza Ife",
        articles: "Zolemba",
        welcome: "Takulandirani ku Universal Global Encyclopedia",
        search: "Sakani",
        description: "Phunzirani sayansi, ukadaulo ndi chitukuko cha anthu."
    },

    fr: {
        tagline: "La connaissance pour tous",
        home: "Accueil",
        education: "Éducation",
        business: "Entreprise",
        technology: "Technologie",
        about: "À propos",
        articles: "Articles",
        welcome: "Bienvenue à Universal Global Encyclopedia",
        search: "Rechercher",
        description: "Explorez la science, la technologie et l'humanité."
    },

    sw: {
        tagline: "Maarifa kwa Kila Mtu",
        home: "Nyumbani",
        education: "Elimu",
        business: "Biashara",
        technology: "Teknolojia",
        about: "Kuhusu Sisi",
        articles: "Makala",
        welcome: "Karibu Universal Global Encyclopedia",
        search: "Tafuta",
        description: "Gundua sayansi, teknolojia na maendeleo ya binadamu."
    },

    es: {
        tagline: "Conocimiento para todos",
        home: "Inicio",
        education: "Educación",
        business: "Negocios",
        technology: "Tecnología",
        about: "Acerca de",
        articles: "Artículos",
        welcome: "Bienvenido a Universal Global Encyclopedia",
        search: "Buscar",
        description: "Explora la ciencia, la tecnología y la humanidad."
    },

    pt: {
        tagline: "Conhecimento para Todos",
        home: "Início",
        education: "Educação",
        business: "Negócios",
        technology: "Tecnologia",
        about: "Sobre",
        articles: "Artigos",
        welcome: "Bem-vindo à Universal Global Encyclopedia",
        search: "Pesquisar",
        description: "Explore ciência, tecnologia e humanidade."
    },

    ar: {
        tagline: "المعرفة للجميع",
        home: "الرئيسية",
        education: "التعليم",
        business: "الأعمال",
        technology: "التكنولوجيا",
        about: "معلومات عنا",
        articles: "المقالات",
        welcome: "مرحبًا بكم في الموسوعة العالمية الشاملة",
        search: "بحث",
        description: "اكتشف العلوم والتكنولوجيا والإنسانية."
    }

};


/* =====================================================
   3. CHANGE WEBSITE LANGUAGE
===================================================== */

function changeLanguage() {

    const selector = document.getElementById("languageSelect");

    if (!selector) return;

    const language = selector.value;
    const t = translations[language];

    if (!t) return;

    const elements = {
        tagline: t.tagline,
        navHome: t.home,
        navEducation: t.education,
        navBusiness: t.business,
        navTechnology: t.technology,
        navAbout: t.about,
        welcomeTitle: t.welcome,
        homeDescription: t.description,
        searchButton: t.search
    };

    Object.keys(elements).forEach(function(id) {

        const element = document.getElementById(id);

        if (element) {
            element.innerText = elements[id];
        }

    });

}


/* =====================================================
   4. ARTICLE CATEGORY DISPLAY
===================================================== */

function showArticle(category) {

    const articleContent = document.getElementById("articleReader");

    if (!articleContent) return;

    const articles = {

        science: `
            <h3>Science and Education</h3>
            <p>
                Science is the systematic study of the natural world
                through observation, experiments and research.
            </p>
            <p>
                Education helps people develop knowledge, skills,
                creativity and critical thinking.
            </p>
        `,

        history: `
            <h3>History and Civilization</h3>
            <p>
                History is the study of past events, societies,
                cultures and human development.
            </p>
            <p>
                Understanding history helps humanity learn from
                previous generations.
            </p>
        `,

        business: `
            <h3>Business and Entrepreneurship</h3>
            <p>
                Business involves creating products and services
                that solve problems and provide value.
            </p>
            <p>
                Entrepreneurship encourages innovation,
                creativity and economic development.
            </p>
        `,

        technology: `
            <h3>Technology and Innovation</h3>
            <p>
                Technology uses scientific knowledge to develop
                tools, systems and solutions.
            </p>
            <p>
                Artificial Intelligence, computers and software
                are examples of modern technology.
            </p>
        `,

        environment: `
            <h3>Environment and Nature</h3>
            <p>
                The environment includes air, water, land,
                plants, animals and ecosystems.
            </p>
            <p>
                Protecting the environment supports life
                and sustainable development.
            </p>
        `,

        geography: `
            <h3>Geography and the World</h3>
            <p>
                Geography studies Earth's physical features,
                people, places and environments.
            </p>
            <p>
                It helps us understand our planet and its resources.
            </p>
        `

    };

    articleContent.innerHTML =
        articles[category] || "<p>Article not found.</p>";

    articleContent.scrollIntoView({
        behavior: "smooth"
    });

}


/* =====================================================
   5. ARTICLE DATABASE
===================================================== */

const articleDatabase = [

    {
        title: "Science and Education",
        category: "Science",
        keywords: "science education learning research knowledge",
        description: "Understanding science, education and human knowledge.",
        content: `
Science is the systematic study of the natural world.

It helps humanity understand how things work through observation,
experimentation, research and evidence.

Education gives people the opportunity to develop knowledge,
skills, creativity and critical thinking.

Science and education work together to improve human life.
        `,
        references: [
            {
                name: "UNESCO",
                url: "https://www.unesco.org/"
            },
            {
                name: "NASA",
                url: "https://www.nasa.gov/"
            }
        ]
    },

    {
        title: "African History and Civilizations",
        category: "History",
        keywords: "Africa history civilization ancient Egypt culture",
        description: "Explore African history, civilizations and cultural development.",
        content: `
Africa has a long and diverse history.

Ancient African societies developed knowledge in agriculture,
architecture, mathematics, medicine, trade and governance.

Ancient Egypt, Nubia, Great Zimbabwe and many other societies
contributed to human civilization.

Studying African history helps us understand the development
of humanity and the contributions of African societies.
        `,
        references: [
            {
                name: "UNESCO World Heritage",
                url: "https://whc.unesco.org/"
            },
            {
                name: "Encyclopaedia Britannica",
                url: "https://www.britannica.com/"
            }
        ]
    },

    {
        title: "Business, Entrepreneurship and Finance",
        category: "Business",
        keywords: "business entrepreneurship finance money company",
        description: "Learn about business creation, financial knowledge and entrepreneurship.",
        content: `
Business involves creating and providing products or services
that solve problems and provide value to customers.

Entrepreneurship is the process of identifying opportunities,
developing ideas and building businesses.

Financial knowledge helps individuals and organizations
manage money, budgets, savings and investments.

Innovation and problem-solving are important elements
of successful entrepreneurship.
        `,
        references: [
            {
                name: "World Bank",
                url: "https://www.worldbank.org/"
            },
            {
                name: "International Finance Corporation",
                url: "https://www.ifc.org/"
            }
        ]
    },

    {
        title: "Technology and Artificial Intelligence",
        category: "Technology",
        keywords: "technology artificial intelligence AI computers programming",
        description: "Understand computers, software, programming and artificial intelligence.",
        content: `
Technology is the application of scientific knowledge
to create tools, systems and solutions.

Computers allow people to process information,
communicate and perform complex tasks.

Programming is the process of writing instructions
that computers can understand and execute.

Artificial Intelligence is a field of computer science
that develops systems capable of performing tasks
that normally require human intelligence.

Machine learning is one area of artificial intelligence
where systems learn patterns from data.
        `,
        references: [
            {
                name: "Google AI",
                url: "https://ai.google/"
            },
            {
                name: "IBM",
                url: "https://www.ibm.com/artificial-intelligence"
            }
        ]
    },

    {
        title: "Health and Environmental Protection",
        category: "Environment",
        keywords: "health environment nature protection pollution",
        description: "Learn about human well-being and environmental protection.",
        content: `
Human health and environmental protection are connected.

Clean water, clean air, sanitation and safe food
are important for healthy communities.

Environmental pollution can affect people,
animals and ecosystems.

Protecting natural resources helps support
a healthier and more sustainable future.
        `,
        references: [
            {
                name: "World Health Organization",
                url: "https://www.who.int/"
            },
            {
                name: "United Nations Environment Programme",
                url: "https://www.unep.org/"
            }
        ]
    },

    {
        title: "Agriculture and Food Security",
        category: "Agriculture",
        keywords: "agriculture farming food security crops soil",
        description: "Explore farming, food production and sustainable agriculture.",
        content: `
Agriculture is the practice of growing crops
and raising animals for food and other products.

It supports livelihoods, economies and food systems.

Modern agriculture uses scientific knowledge,
technology, irrigation, soil management and research.

Sustainable agriculture aims to produce food
while protecting natural resources.
        `,
        references: [
            {
                name: "Food and Agriculture Organization",
                url: "https://www.fao.org/"
            },
            {
                name: "International Fund for Agricultural Development",
                url: "https://www.ifad.org/"
            }
        ]
    },

    {
        title: "World History and Civilization",
        category: "History",
        keywords: "world history civilization society culture ancient modern",
        description: "Explore the development of human societies around the world.",
        content: `
Human civilization has developed over thousands of years.

People created communities, systems of government,
languages, technologies, trade networks and cultures.

Different societies influenced one another through
migration, exploration, communication and trade.

World history helps us understand how human societies
have changed over time.
        `,
        references: [
            {
                name: "UNESCO",
                url: "https://www.unesco.org/"
            },
            {
                name: "Encyclopaedia Britannica",
                url: "https://www.britannica.com/"
            }
        ]
    },

    {
        title: "Cybersecurity and Digital Safety",
        category: "Technology",
        keywords: "cybersecurity internet safety privacy passwords digital security",
        description: "Learn how to protect information, devices and online accounts.",
        content: `
Cybersecurity is the practice of protecting computers,
networks, systems and information from digital threats.

Strong passwords, software updates and careful internet use
help reduce security risks.

People should avoid suspicious links,
protect personal information and use trusted services.

Digital safety is important for individuals,
businesses and educational institutions.
        `,
        references: [
            {
                name: "Cybersecurity and Infrastructure Security Agency",
                url: "https://www.cisa.gov/"
            },
            {
                name: "National Cyber Security Centre",
                url: "https://www.ncsc.gov.uk/"
            }
        ]
    },

    {
        title: "Mathematics and Engineering",
        category: "Science",
        keywords: "mathematics engineering numbers calculations design",
        description: "Understand mathematics, engineering and problem-solving.",
        content: `
Mathematics is the study of numbers, patterns,
structures, quantities and relationships.

Engineering applies scientific and mathematical
knowledge to design and build solutions.

Engineers work in areas such as construction,
electronics, software, energy and transportation.

Mathematics and engineering help solve
real-world problems.
        `,
        references: [
            {
                name: "UNESCO",
                url: "https://www.unesco.org/"
            },
            {
                name: "World Federation of Engineering Organizations",
                url: "https://www.wfeo.org/"
            }
        ]
    },

    {
        title: "Geography and World Environment",
        category: "Geography",
        keywords: "geography world environment earth climate continents",
        description: "Discover Earth's features, continents, climate and natural resources.",
        content: `
Geography is the study of Earth, its physical features,
people, places and environments.

It includes the study of continents, oceans,
mountains, rivers, climate and natural resources.

Geography helps us understand how people
interact with the environment.

It also supports planning, conservation
and sustainable development.
        `,
        references: [
            "https://www.nationalgeographic.com/",
            "https://www.unep.org/"
        ]
    }

];


/* =====================================================
   6. SEARCH ARTICLES
===================================================== */

function searchArticles() {

    const input = document.getElementById("articleSearchInput");

    const results = document.getElementById("articleSearchResults");

    if (!input || !results) return;

    const searchText = input.value.toLowerCase().trim();

    results.innerHTML = "";

    if (!searchText) {

        results.innerHTML =
            "<p>Please enter a keyword to search.</p>";

        return;
    }

    let found = 0;

    articleDatabase.forEach(function(article, index) {

        const searchableText = (
            article.title + " " +
            article.category + " " +
            article.keywords + " " +
            article.description
        ).toLowerCase();

        if (searchableText.includes(searchText)) {

            found++;

            const card = document.createElement("div");

            card.className = "article-result";

            const title = document.createElement("h3");
            title.textContent = article.title;

            const description = document.createElement("p");
            description.textContent = article.description;

            const button = document.createElement("button");
            button.textContent = "Read Article";

            button.addEventListener("click", function() {
                readArticle(index);
            });

            card.appendChild(title);
            card.appendChild(description);
            card.appendChild(button);

            results.appendChild(card);

        }

    });

    if (found === 0) {

        results.innerHTML =
            "<p>No articles found. Try another keyword.</p>";

    }

}


/* =====================================================
   7. READ ARTICLE
===================================================== */

function readArticle(index) {

    const article = articleDatabase[index];

    const reader = document.getElementById("articleReader");

    if (!reader) return;

    if (!article) {

        reader.innerHTML = "<p>Article not found.</p>";

        return;
    }

    const paragraphs = article.content.trim().split(/\n\s*\n/);

    let contentHTML = "";

    paragraphs.forEach(function(paragraph) {

        const p = document.createElement("p");

        p.textContent = paragraph.trim();

        contentHTML += p.outerHTML;

    });

    let referencesHTML = "";

    if (article.references && article.references.length > 0) {

        referencesHTML = `
            <h3>References and Further Learning</h3>
            <ul>
        `;

        article.references.forEach(function(reference) {

            let name;
            let url;

            if (typeof reference === "string") {
                name = reference;
                url = reference;
            } else {
                name = reference.name;
                url = reference.url;
            }

            const safeURL = /^https?:\/\//i.test(url);

            if (safeURL) {

                referencesHTML += `
                    <li>
                        <a href="${url}"
                           target="_blank"
                           rel="noopener noreferrer">
                           ${name}
                        </a>
                    </li>
                `;

            }

        });

        referencesHTML += "</ul>";

    }

    reader.innerHTML = `
        <article class="full-article">

            <h2>${article.title}</h2>

            <p><strong>Category:</strong> ${article.category}</p>

            ${contentHTML}

            ${referencesHTML}

        </article>
    `;

    reader.scrollIntoView({
        behavior: "smooth"
    });

}


/* =====================================================
   8. LEARNING DIRECTORY SEARCH
===================================================== */

function filterResources() {

    const input = document.getElementById("resourceSearch");

    const resourceCount = document.getElementById("resourceCount");

    const cards = document.querySelectorAll(
        "#learning-directory .resource-card"
    );

    if (!input) return;

    const searchText = input.value.toLowerCase().trim();

    let visibleCount = 0;

    cards.forEach(function(card) {

        const cardText = (
            card.innerText + " " +
            (card.getAttribute("data-search") || "")
        ).toLowerCase();

        const matches = cardText.includes(searchText);

        card.style.display = matches ? "" : "none";

        if (matches) {
            visibleCount++;
        }

    });

    if (resourceCount) {

        resourceCount.innerText =
            visibleCount + " learning resources found";

    }

}


/* =====================================================
   9. UGE GLOBAL DIRECTORY SEARCH
===================================================== */

function ugeSearchDirectory() {

    const input = document.getElementById("ugeGlobalSearch");

    const cards = document.querySelectorAll(
        "#ugeDirectoryGrid .uge-resource"
    );

    const count = document.getElementById("ugeDirectoryCount");

    if (!input) return;

    const query = input.value.toLowerCase().trim();

    let visible = 0;

    cards.forEach(function(card) {

        const searchableText = (
            card.innerText + " " +
            (card.dataset.search || "") + " " +
            (card.dataset.category || "")
        ).toLowerCase();

        const matches = searchableText.includes(query);

        card.hidden = !matches;

        if (matches) {
            visible++;
        }

    });

    if (count) {

        count.textContent =
            visible + " knowledge categories/resources displayed.";

    }

}


/* =====================================================
   10. UGE GLOBAL DIRECTORY CATEGORY FILTERS
===================================================== */

function ugeFilterDirectory(category) {

    const cards = document.querySelectorAll(
        "#ugeDirectoryGrid .uge-resource"
    );

    const input = document.getElementById("ugeGlobalSearch");

    const count = document.getElementById("ugeDirectoryCount");

    if (input) {
        input.value = "";
    }

    let visible = 0;

    cards.forEach(function(card) {

        const matches =
            category === "all" ||
            card.dataset.category === category;

        card.hidden = !matches;

        if (matches) {
            visible++;
        }

    });

    if (count) {

        count.textContent =
            visible + " knowledge categories/resources displayed.";

    }

}


/* =====================================================
   11. UGE × UGDC ECOSYSTEM NAVIGATION
===================================================== */

function openUGEPlatform(platform) {

    const platforms = {

        ugdc: "https://osmanmsukwa32-ai.github.io/UGDC-OFFICIAL-WEBSITE-/",

        uge: "https://osmanmsukwa32-ai.github.io/Universal-Global-Encyclopedia.-Bs/",

        eliteshop: "https://osmanmsukwa32-ai.github.io/Eliteshop-/",

        agriculture: "https://osmanmsukwa32-ai.github.io/UGE-Cannabis-and-Agriculture/"

    };

    const url = platforms[platform];

    if (url) {
        window.open(url, "_blank", "noopener,noreferrer");
    }

}


/* =====================================================
   12. INITIALIZE UGE WEBSITE
===================================================== */

document.addEventListener("DOMContentLoaded", function() {

    // Learning resources search
    const resourceSearch = document.getElementById("resourceSearch");

    if (resourceSearch) {

        resourceSearch.addEventListener("input", filterResources);

        filterResources();

    }

    // Global directory search
    const globalSearch = document.getElementById("ugeGlobalSearch");

    if (globalSearch) {

        globalSearch.addEventListener("input", ugeSearchDirectory);

        ugeSearchDirectory();

    }

    // Article search with Enter key
    const articleSearch = document.getElementById("articleSearchInput");

    if (articleSearch) {

        articleSearch.addEventListener("keydown", function(event) {

            if (event.key === "Enter") {
                searchArticles();
            }

        });

    }

    // Main website search with Enter key
    const websiteSearch = document.getElementById("searchInput");

    if (websiteSearch) {

        websiteSearch.addEventListener("keydown", function(event) {

            if (event.key === "Enter") {
                searchWebsite();
            }

        });

    }

    // Automatic copyright year
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    console.log("UGE Digital Ecosystem Loaded Successfully!");

});

// UGE OFFICIAL WEBSITE SEARCH

document.addEventListener("DOMContentLoaded", function () {

  const input =
    document.getElementById("officialWebsiteSearch");

  const cards =
    document.querySelectorAll(".official-card");

  const noResults =
    document.getElementById("officialNoResults");

  if (!input) return;

  input.addEventListener("input", function () {

    const query = input.value.toLowerCase().trim();

    let found = 0;

    cards.forEach(function (card) {

      const text =
        (card.innerText + " " +
        card.dataset.search).toLowerCase();

      const match = text.includes(query);

      card.style.display = match ? "" : "none";

      if (match) found++;

    });

    noResults.style.display =
      found === 0 ? "block" : "none";

  });

});
