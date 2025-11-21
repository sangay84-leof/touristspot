// Sample tourist spots data
const spots = [
    {
        name: "Tiger’s Peak",
        category: "Nature",
        location: "Bhutan",
        img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
        shortDesc: "Panoramic mountain viewpoint.",
        description: "Tiger’s Peak offers breathtaking sunrise views...",
        bestTime: "March–May",
        entryFee: "Free",
        howToReach: "Local taxi or hiking trail.",
        gallery: [
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
            "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
        ]
    },

    {
        name: "Old Town Bazaar",
        category: "Cultural",
        location: "India",
        img: "https://images.unsplash.com/photo-1550956205-598b2031a6ad",
        shortDesc: "Historical local market.",
        description: "A vibrant place with street food and traditional crafts...",
        bestTime: "Year-round",
        entryFee: "Free",
        howToReach: "Rickshaw or local bus.",
        gallery: []
    },

    {
        name: "River Rapids",
        category: "Adventure",
        location: "Nepal",
        img: "https://images.unsplash.com/photo-1508859838037-96f3e235a4bb",
        shortDesc: "White-water rafting adventure.",
        description: "Experience thrilling rafting experiences with guided tours...",
        bestTime: "October–December",
        entryFee: "$20",
        howToReach: "Tour operator jeep services.",
        gallery: []
    },

    {
        name: "Lotus Temple",
        category: "Cultural",
        location: "Delhi",
        img: "https://images.unsplash.com/photo-1533105079780-92b9be482077",
        shortDesc: "Modern architecture landmark.",
        description: "The Lotus Temple represents peace with stunning design...",
        bestTime: "November–February",
        entryFee: "Free",
        howToReach: "Metro Blue Line.",
        gallery: []
    },

    {
        name: "Sunset Beach",
        category: "Nature",
        location: "Thailand",
        img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        shortDesc: "Perfect beach for evening walks.",
        description: "A peaceful and stunning beach with golden sand...",
        bestTime: "December–April",
        entryFee: "Free",
        howToReach: "Local scooter or taxi.",
        gallery: []
    },

    {
        name: "Skyline Museum",
        category: "City",
        location: "Singapore",
        img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4",
        shortDesc: "Interactive modern museum.",
        description: "A museum showcasing the modern history of the city...",
        bestTime: "Year-round",
        entryFee: "$15",
        howToReach: "MRT Yellow Line.",
        gallery: []
    },
];

// DOM elements
const spotsContainer = document.getElementById("spotsContainer");
const searchInput = document.getElementById("searchInput");
const filterBtns = document.querySelectorAll(".filter-btn");

// Modal elements
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalBestTime = document.getElementById("modalBestTime");
const modalEntryFee = document.getElementById("modalEntryFee");
const modalHowToReach = document.getElementById("modalHowToReach");
const modalGallery = document.getElementById("modalGallery");
const closeModal = document.getElementById("closeModal");

/* ---------- Render Cards ---------- */
function renderSpots(data) {
    spotsContainer.innerHTML = "";

    data.forEach((spot, index) => {
        const card = document.createElement("article");
        card.className = "card";
        card.innerHTML = `
            <img src="${spot.img}" alt="${spot.name}" loading="lazy">
            <h3>${spot.name}</h3>
            <p>${spot.shortDesc}</p>
            <p><strong>Location:</strong> ${spot.location}</p>
            <button class="view-btn" onclick="openModal(${index})">View Details</button>
        `;
        spotsContainer.appendChild(card);
    });
}

/* ---------- Search Filter ---------- */
searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();
    const filtered = spots.filter(
        (spot) =>
            spot.name.toLowerCase().includes(query) ||
            spot.location.toLowerCase().includes(query)
    );
    renderSpots(filtered);
});

/* ---------- Category Filter ---------- */
filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        const cat = btn.dataset.category;
        if (cat === "all") renderSpots(spots);
        else renderSpots(spots.filter((s) => s.category === cat));
    });
});

/* ---------- Modal Function ---------- */
function openModal(index) {
    const spot = spots[index];

    modal.style.display = "flex";
    modalImg.src = spot.img;
    modalTitle.textContent = spot.name;
    modalDescription.textContent = spot.description;
    modalBestTime.textContent = spot.bestTime;
    modalEntryFee.textContent = spot.entryFee;
    modalHowToReach.textContent = spot.howToReach;

    modalGallery.innerHTML = "";
    spot.gallery.forEach((img) => {
        const g = document.createElement("img");
        g.src = img;
        g.className = "thumb";
        modalGallery.appendChild(g);
    });
}

closeModal.onclick = () => (modal.style.display = "none");
window.onkeydown = (e) => e.key === "Escape" && (modal.style.display = "none");

// Initial Load
renderSpots(spots);
