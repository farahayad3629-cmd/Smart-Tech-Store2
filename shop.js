
document.addEventListener("DOMContentLoaded", function () {

    // ================= ELEMENTS =================

    const productsGrid = document.getElementById("productsGrid");
    const products = Array.from(
        document.querySelectorAll(".shop-product")
    );

    const categories = document.querySelectorAll(".category-btn");
    const searchInput = document.getElementById("searchInput");
    const maxPrice = document.getElementById("maxPrice");
    const priceValue = document.getElementById("priceValue");
    const sortProducts = document.getElementById("sortProducts");
    const productsCount = document.getElementById("productsCount");
    const noProducts = document.getElementById("noProducts");
    const resetFilters = document.getElementById("resetFilters");

    let selectedCategory = "all";


    // ================= CATEGORY COUNTS =================

    function updateCategoryCounts() {

        categories.forEach(button => {

            const category = button.dataset.category;
            const countElement = button.querySelector(".category-count");

            const count = category === "all"
                ? products.length
                : products.filter(product =>
                    product.dataset.category === category
                ).length;

            countElement.textContent = count;

        });

    }


    // ================= CATEGORY FILTER =================

    categories.forEach(button => {

        button.addEventListener("click", function () {

            categories.forEach(btn => {
                btn.classList.remove("active");
            });

            this.classList.add("active");

            selectedCategory = this.dataset.category;

            filterProducts();

        });

    });


    // ================= SEARCH FILTER =================

    searchInput.addEventListener("input", filterProducts);


    // ================= PRICE FILTER =================

    maxPrice.addEventListener("input", function () {

        priceValue.textContent = "$" + this.value;

        filterProducts();

    });


    // ================= SORT PRODUCTS =================

    sortProducts.addEventListener("change", filterProducts);


    // ================= MAIN FILTER FUNCTION =================

    function filterProducts() {

        const searchText = searchInput.value
            .trim()
            .toLowerCase();

        const maximumPrice = Number(maxPrice.value);

        let visibleProducts = products.filter(product => {

            const name = product.dataset.name.toLowerCase();

            const category = product.dataset.category;

            const price = Number(product.dataset.price);

            const matchesCategory =
                selectedCategory === "all" ||
                category === selectedCategory;

            const matchesSearch =
                name.includes(searchText);

            const matchesPrice =
                price <= maximumPrice;

            return (
                matchesCategory &&
                matchesSearch &&
                matchesPrice
            );

        });


        // ================= SORTING =================

        const sortValue = sortProducts.value;

        if (sortValue === "low") {

            visibleProducts.sort((a, b) =>
                Number(a.dataset.price) -
                Number(b.dataset.price)
            );

        }

        else if (sortValue === "high") {

            visibleProducts.sort((a, b) =>
                Number(b.dataset.price) -
                Number(a.dataset.price)
            );

        }

        else if (sortValue === "rating") {

            visibleProducts.sort((a, b) =>
                Number(b.dataset.rate) -
                Number(a.dataset.rate)
            );

        }

        else if (sortValue === "name") {

            visibleProducts.sort((a, b) =>
                a.dataset.name.localeCompare(b.dataset.name)
            );

        }


        // ================= DISPLAY PRODUCTS =================

        products.forEach(product => {
            product.style.display = "none";
        });

        visibleProducts.forEach(product => {
            product.style.display = "flex";
            productsGrid.appendChild(product);
        });


        // ================= RESULTS COUNT =================

        productsCount.textContent =
            `Showing ${visibleProducts.length} products`;

        noProducts.hidden = visibleProducts.length !== 0;

    }


    // ================= RESET FILTERS =================

    resetFilters.addEventListener("click", function () {

        selectedCategory = "all";

        searchInput.value = "";

        maxPrice.value = 900;

        priceValue.textContent = "$900";

        sortProducts.value = "featured";

        categories.forEach(button => {
            button.classList.remove("active");
        });

        document.querySelector(
            '.category-btn[data-category="all"]'
        ).classList.add("active");

        filterProducts();

    });

// ================= ADD TO CART =================

// ================= CART SYSTEM =================

// Start from zero in a new browser session
let cartCount = Number(sessionStorage.getItem("techoraCartCount")) || 0;

const cartBadge = document.getElementById("cartBadge");

// UPDATE CART BADGE
function updateCartBadge() {
    if (!cartBadge) return;

    cartBadge.textContent = cartCount;
    cartBadge.setAttribute("data-count", cartCount);

    // Restart animation
    cartBadge.classList.remove("animate");
    void cartBadge.offsetWidth;

    if (cartCount > 0) {
        cartBadge.classList.add("animate");
    }
}

// INITIAL UPDATE
updateCartBadge();

// ADD TO CART BUTTONS
document.querySelectorAll(".add-cart").forEach(button => {
    button.addEventListener("click", function () {
        if (this.classList.contains("added")) return; // منع الدوس مرتين

        cartCount++;
        sessionStorage.setItem("techoraCartCount", cartCount);
        updateCartBadge();

        const originalText = this.textContent;
        this.textContent = "Added ✓";
        this.classList.add("added");

        setTimeout(() => {
            this.textContent = originalText;
            this.classList.remove("added");
        }, 1200);
    });
});

// ================= VIEW PRODUCT =================
document.querySelectorAll(".view-product").forEach(button => {
    button.addEventListener("click", function () {
        const product = this.closest(".shop-product");
        if (!product) return; // حماية لو الزرار مش جوه منتج

        const name = product.dataset.name;
        const price = product.dataset.price;
        const category = product.dataset.category;
        const rating = product.dataset.rate;
        const review = product.dataset.review;

        alert(
            "Product: " + name +
            "\nCategory: " + category +
            "\nPrice: $" + price +
            "\nRating: " + rating +
            "\nReviews: " + review
        );
    });
});
   

    // ================= URL CATEGORY =================

    const params = new URLSearchParams(window.location.search);

    const urlCategory = params.get("category");

    if (urlCategory) {

        const categoryButton = Array.from(categories).find(
            button =>
                button.dataset.category.toLowerCase() ===
                urlCategory.toLowerCase()
        );

        if (categoryButton) {
            categoryButton.click();
        }

    }


    // ================= INITIALIZATION =================

    updateCategoryCounts();

    filterProducts();

});
