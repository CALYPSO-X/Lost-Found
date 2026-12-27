const items = [
    {
        name: "Black Wallet",
        type: "lost",
        category: "wallet",
        location: "Library",
        date: "2026-08-30"
    },
    {
        name: "Bluetooth Earbuds",
        type: "found",
        category: "electronics",
        location: "Canteen",
        date: "2026-08-29"
    }
];

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const results = document.getElementById("searchResults");
const resultCount = document.getElementById("resultCount");

function searchItems() {

    const query = searchInput.value.toLowerCase();

    const filtered = items.filter(item =>
        item.name.toLowerCase().includes(query)
    );

    resultCount.textContent = `${filtered.length} items`;

    if (filtered.length === 0) {
        results.innerHTML = `
            <div class="card empty-state">
                <p>No matching items found.</p>
            </div>
        `;
        return;
    }

    results.innerHTML = filtered.map(item => `
        <article class="card item-card">

            <small>${item.type.toUpperCase()}</small>

            <h3>${item.name}</h3>

            <p>Category: ${item.category}</p>
            <p>Location: ${item.location}</p>
            <p>Date: ${item.date}</p>

        </article>
    `).join("");
}

searchBtn.addEventListener("click", searchItems);