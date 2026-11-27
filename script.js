
// Selecting HTML elements
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const restaurantCards = document.querySelectorAll(".restaurant-card");
const categoryButtons = document.querySelectorAll(".category-btn");
const noResults = document.getElementById("noResults");
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

// Store the selected category
let selectedCategory = "all";

// Function to search and filter restaurants
function filterRestaurants() {
    const searchText = searchInput.value.toLowerCase();
    let visibleCount = 0;

    restaurantCards.forEach(function(card) {
        const restaurantName = card.querySelector("h3").textContent.toLowerCase();
        const category = card.dataset.category;

        const matchesSearch = restaurantName.includes(searchText);
        const matchesCategory = selectedCategory === "all" ||
                                category === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    // Display message when no restaurants match
    noResults.style.display = visibleCount === 0 ? "block" : "none";
}

// Search button click
searchBtn.addEventListener("click", filterRestaurants);

// Search while typing
searchInput.addEventListener("input", filterRestaurants);

// Filter restaurants by food category
categoryButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        categoryButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        filterRestaurants();
    });
});

// Mobile navigation menu
menuBtn.addEventListener("click", function() {
    navbar.classList.toggle("show");
});

// Close mobile menu after clicking a navigation link
document.querySelectorAll(".navbar a").forEach(function(link) {
    link.addEventListener("click", function() {
        navbar.classList.remove("show");
    });
});

// Order Now button functionality
document.querySelectorAll(".order-btn").forEach(function(button) {
    button.addEventListener("click", function() {
        const restaurantName = button.closest(".restaurant-card")
                                    .querySelector("h3").textContent;

        alert("Welcome to " + restaurantName + "! Your order selection has started.");
    });
});
