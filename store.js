// =======================
// SEARCH FUNCTION
// =======================
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");

const allCards = document.querySelectorAll(".card");

function searchProducts() {
    const value = searchInput.value.toLowerCase();

    allCards.forEach(card => {
        const text = card.innerText.toLowerCase();

        if (text.includes(value)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

searchBtn.addEventListener("click", searchProducts);
searchInput.addEventListener("keyup", searchProducts);
// =======================
// SORT FUNCTION (PRICE)
// =======================
const sortFilter = document.getElementById("sort-filter");

sortFilter.addEventListener("change", () => {
    let cardsArray = Array.from(allCards);

    if (sortFilter.value === "price-asc") {
        cardsArray.sort((a, b) => getPrice(a) - getPrice(b));
    } 
    else if (sortFilter.value === "price-desc") {
        cardsArray.sort((a, b) => getPrice(b) - getPrice(a));
    }
    cardsArray.forEach(card => card.parentElement.appendChild(card));
});

function getPrice(card) {
    let text = card.innerText;
    let match = text.match(/price:\s*(\d+)/i);
    return match ? parseInt(match[1]) : 0;
}

// CATEGORY FILTER (basic)
const categoryFilter = document.getElementById("category-filter");

// auto fill categories
const categories = document.querySelectorAll(".section-title");

categories.forEach(cat => {
    let option = document.createElement("option");
    option.value = cat.innerText.toLowerCase();
    option.innerText = cat.innerText;
    categoryFilter.appendChild(option);
});

categoryFilter.addEventListener("change", () => {
    let value = categoryFilter.value.toLowerCase();

    categories.forEach(section => {
        let nextRow = section.nextElementSibling;

        if (value === "" || section.innerText.toLowerCase() === value) {
            section.style.display = "block";
            nextRow.style.display = "grid";
        } else {
            section.style.display = "none";
            nextRow.style.display = "none";
        }
    });
});

if(localStorage.getItem("loggedIn") !== "true"){
    window.location.href = "index.html";
}

