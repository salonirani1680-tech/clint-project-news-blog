
// News Data
const newsData = [
    {
        id: 1,
        category: "Technology",
        title: "Artificial Intelligence is Changing the Future",
        description: "Discover how AI is transforming industries and everyday life.",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=700&q=70",
        date: "Nov 16, 2026",
        read: "5 min read"
    },
    {
        id: 2,
        category: "Business",
        title: "New Business Trends Every Entrepreneur Should Know",
        description: "Explore the latest business ideas and opportunities.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&q=70",
        date: "Nov 15, 2026",
        read: "4 min read"
    },
    {
        id: 3,
        category: "Sports",
        title: "The Importance of Fitness in Daily Life",
        description: "Learn how sports and fitness improve physical health.",
        image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=700&q=70",
        date: "Nov 14, 2026",
        read: "3 min read"
    },
    {
        id: 4,
        category: "Education",
        title: "Digital Learning is Transforming Education",
        description: "Technology is creating new learning opportunities.",
        image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=700&q=70",
        date: "Nov 13, 2026",
        read: "6 min read"
    },
    {
        id: 5,
        category: "Health",
        title: "Simple Habits for a Healthy Lifestyle",
        description: "Small daily changes can improve your overall wellbeing.",
        image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=700&q=70",
        date: "Nov 12, 2026",
        read: "4 min read"
    },
    {
        id: 6,
        category: "Technology",
        title: "How Technology Makes Our Life Easier",
        description: "Discover modern innovations changing everyday activities.",
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=700&q=70",
        date: "Nov 11, 2026",
        read: "5 min read"
    },
    {
        id: 7,
        category: "Business",
        title: "The Growth of Online Businesses",
        description: "Understand the opportunities in the digital marketplace.",
        image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=700&q=70",
        date: "Nov 10, 2026",
        read: "4 min read"
    },
    {
        id: 8,
        category: "Sports",
        title: "Why Teamwork Matters in Sports",
        description: "Teamwork and dedication are important for success.",
        image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=700&q=70",
        date: "Nov 09, 2026",
        read: "3 min read"
    },
    {
        id: 9,
        category: "Education",
        title: "Best Skills to Learn for Your Career",
        description: "Build practical skills to prepare for future opportunities.",
        image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=700&q=70",
        date: "Nov 08, 2026",
        read: "5 min read"
    },
    {
        id: 10,
        category: "Health",
        title: "Importance of Mental Wellness",
        description: "Understand the importance of maintaining a balanced lifestyle.",
        image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=700&q=70",
        date: "Nov 07, 2026",
        read: "4 min read"
    },
    {
        id: 11,
        category: "Technology",
        title: "The Future of Web Development",
        description: "Explore modern web technologies and development trends.",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700&q=70",
        date: "Nov 06, 2026",
        read: "6 min read"
    },
    {
        id: 12,
        category: "Business",
        title: "How Startups Build Successful Brands",
        description: "Learn the fundamentals of building a strong business.",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=700&q=70",
        date: "Nov 05, 2026",
        read: "5 min read"
    }
];

// DOM Elements
const newsContainer = document.getElementById("newsContainer");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const categoryButtons = document.querySelectorAll(".category-btn");
const loadMoreBtn = document.getElementById("loadMoreBtn");
const noResults = document.getElementById("noResults");

// Application State
let selectedCategory = "All";
let searchText = "";
let visibleNews = 6;

const bookmarkedNews = new Set();

// Debounce Function
// Prevents unnecessary repeated search operations.
function debounce(callback, delay = 300) {
    let timer;

    return function (...args) {
        clearTimeout(timer);

        timer = setTimeout(() => {
            callback(...args);
        }, delay);
    };
}

// Filter News
function getFilteredNews() {
    return newsData.filter(news => {

        const matchesCategory =
            selectedCategory === "All" ||
            news.category === selectedCategory;

        const searchableText =
            `${news.title} ${news.description} ${news.category}`
            .toLowerCase();

        const matchesSearch =
            searchableText.includes(searchText.toLowerCase());

        return matchesCategory && matchesSearch;
    });
}

// Render News Cards
function displayNews() {

    const filteredNews = getFilteredNews();

    const visibleItems = filteredNews.slice(0, visibleNews);

    newsContainer.innerHTML = visibleItems.map(news => {

        const isBookmarked = bookmarkedNews.has(news.id);

        return `
            <article class="news-card">

                <img
                    src="${news.image}"
                    alt="${news.category}: ${news.title}"
                    loading="lazy"
                    decoding="async"
                    width="700"
                    height="450"
                >

                <div class="news-info">

                    <span class="news-category">
                        ${news.category}
                    </span>

                    <h3>${news.title}</h3>

                    <p>${news.description}</p>

                    <div class="news-meta">

                        <span>${news.date}</span>

                        <span>${news.read}</span>

                    </div>

                    <div class="news-meta">

                        <span>NewsWave</span>

                        <button
                            class="bookmark-btn ${isBookmarked ? "saved" : ""}"
                            data-id="${news.id}"
                            aria-label="Bookmark ${news.title}"
                            aria-pressed="${isBookmarked}"
                        >
                            ${isBookmarked ? "♥" : "♡"}
                        </button>

                    </div>

                </div>

            </article>
        `;

    }).join("");

    // Show message if no news found
    noResults.hidden = visibleItems.length !== 0;

    // Hide Load More when all news are visible
    loadMoreBtn.style.display =
        visibleItems.length >= filteredNews.length
        ? "none"
        : "inline-block";
}

// Category Filter
categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        document.querySelector(".category-btn.active")
            ?.classList.remove("active");

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        visibleNews = 6;

        displayNews();

    });

});

// Search News
const handleSearch = debounce(() => {

    searchText = searchInput.value.trim();

    visibleNews = 6;

    displayNews();

}, 300);

searchInput.addEventListener("input", handleSearch);

// Search Button
searchBtn.addEventListener("click", () => {

    searchText = searchInput.value.trim();

    visibleNews = 6;

    displayNews();

});

// Load More News
loadMoreBtn.addEventListener("click", () => {

    visibleNews += 3;

    displayNews();

});

// Bookmark News
newsContainer.addEventListener("click", event => {

    const bookmarkButton = event.target.closest(".bookmark-btn");

    if (!bookmarkButton) return;

    const newsId = Number(bookmarkButton.dataset.id);

    if (bookmarkedNews.has(newsId)) {

        bookmarkedNews.delete(newsId);

    } else {

        bookmarkedNews.add(newsId);

    }

    displayNews();

});

// Dark and Light Mode
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    themeBtn.textContent = isDark ? "☀️" : "🌙";

    themeBtn.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );

});

// Mobile Navigation
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");

    menuBtn.setAttribute("aria-expanded", String(isOpen));

});

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuBtn.setAttribute("aria-expanded", "false");

    });

});

// Newsletter Form
const newsletterForm = document.getElementById("newsletterForm");

newsletterForm.addEventListener("submit", event => {

    event.preventDefault();

    const emailInput = document.getElementById("emailInput");

    const message = document.getElementById("newsletterMessage");

    message.textContent =
        "Thank you! Your subscription demo was successful.";

    newsletterForm.reset();

});

// Back To Top Button
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

}, { passive: true });

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// Dynamic Year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Initial News Display
displayNews();
