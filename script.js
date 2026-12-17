
const defaultAnimals = [
    {
        id: 1,
        name: "Lion",
        count: 4,
        category: "Mammals",
        habitat: "African Grasslands",
        food: "Meat",
        image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=700&auto=format&fit=crop"
    },
    {
        id: 2,
        name: "Elephant",
        count: 8,
        category: "Mammals",
        habitat: "Forests and Grasslands",
        food: "Grass, Leaves and Fruits",
        image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=700&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "Tiger",
        count: 5,
        category: "Mammals",
        habitat: "Forests",
        food: "Meat",
        image: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=700&auto=format&fit=crop"
    },
    {
        id: 4,
        name: "Giraffe",
        count: 6,
        category: "Mammals",
        habitat: "African Savanna",
        food: "Leaves",
        image: "https://images.unsplash.com/photo-1547721064-da6cfb341d50?w=700&auto=format&fit=crop"
    },
    {
        id: 5,
        name: "Peacock",
        count: 10,
        category: "Birds",
        habitat: "Forests",
        food: "Seeds and Insects",
        image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=700&auto=format&fit=crop"
    },
    {
        id: 6,
        name: "Parrot",
        count: 12,
        category: "Birds",
        habitat: "Tropical Forests",
        food: "Fruits and Seeds",
        image: "https://images.unsplash.com/photo-1552728089-4b9f2b2b4e6c?w=700&auto=format&fit=crop"
    },
    {
        id: 7,
        name: "Crocodile",
        count: 3,
        category: "Reptiles",
        habitat: "Rivers and Wetlands",
        food: "Fish and Meat",
        image: "https://images.unsplash.com/photo-1568402102990-bc541580b59f?w=700&auto=format&fit=crop"
    },
    {
        id: 8,
        name: "Tortoise",
        count: 7,
        category: "Reptiles",
        habitat: "Land and Forests",
        food: "Plants and Vegetables",
        image: "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=700&auto=format&fit=crop"
    }
];

let animals = JSON.parse(localStorage.getItem("zooAnimals")) || defaultAnimals;

const animalGrid = document.getElementById("animalGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

function saveAnimals() {
    localStorage.setItem("zooAnimals", JSON.stringify(animals));
}

function updateStats() {
    const total = animals.reduce((sum, animal) => sum + Number(animal.count), 0);

    document.getElementById("totalAnimals").textContent = total;
    document.getElementById("totalSpecies").textContent = animals.length;
    document.getElementById("totalCategories").textContent =
        new Set(animals.map(a => a.category)).size;
}

function displayAnimals() {
    const search = searchInput.value.toLowerCase();
    const category = categoryFilter.value;

    const filtered = animals.filter(animal =>
        animal.name.toLowerCase().includes(search) &&
        (category === "All" || animal.category === category)
    );

    animalGrid.innerHTML = "";

    if (filtered.length === 0) {
        animalGrid.innerHTML = "<h3>No animals found 🐾</h3>";
        return;
    }

    filtered.forEach(animal => {
        const card = document.createElement("div");
        card.className = "animal-card";

        const img = document.createElement("img");
        img.src = animal.image;
        img.alt = animal.name;
        img.loading = "lazy";

        // Try another animal image if the first image fails
        img.onerror = function () {
            this.onerror = null;
            this.src = `https://loremflickr.com/700/450/${encodeURIComponent(animal.name)},animal`;
        };

        const info = document.createElement("div");
        info.className = "animal-info";

        const title = document.createElement("h3");
        title.textContent = animal.name;

        const quantity = document.createElement("p");
        quantity.innerHTML = "<strong>Quantity:</strong> " + animal.count;

        const type = document.createElement("p");
        type.innerHTML = "<strong>Category:</strong> " + animal.category;

        const detailsButton = document.createElement("button");
        detailsButton.className = "details-btn";
        detailsButton.textContent = "View Details";
        detailsButton.addEventListener("click", () => showDetails(animal));

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => deleteAnimal(animal.id));

        info.append(title, quantity, type, detailsButton, deleteButton);
        card.append(img, info);
        animalGrid.appendChild(card);
    });
}

function showDetails(animal) {
    let modal = document.getElementById("animalModal");

    if (!modal) {
        modal = document.createElement("div");
        modal.id = "animalModal";
        modal.className = "animal-modal";
        document.body.appendChild(modal);
    }

    modal.innerHTML = `
        <div class="modal-content">
            <button class="close-modal" aria-label="Close">×</button>
            <img src="${animal.image}" alt="${animal.name}">
            <div class="modal-text">
                <h2>${animal.name}</h2>
                <p><strong>Quantity:</strong> ${animal.count}</p>
                <p><strong>Category:</strong> ${animal.category}</p>
                <p><strong>Habitat:</strong> ${animal.habitat || "Not provided"}</p>
                <p><strong>Food:</strong> ${animal.food || "Not provided"}</p>
            </div>
        </div>
    `;

    modal.style.display = "flex";

    modal.querySelector(".close-modal").onclick = () => {
        modal.style.display = "none";
    };

    modal.onclick = event => {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    };
}

function addAnimal(event) {
    event.preventDefault();

    const name = document.getElementById("animalName").value.trim();
    const count = Number(document.getElementById("animalCount").value);
    const category = document.getElementById("animalCategory").value;
    const image = document.getElementById("animalImage").value.trim();

    if (!name || !Number.isInteger(count) || count < 1 || !category) {
        alert("Enter valid animal details!");
        return;
    }

    animals.push({
        id: Date.now(),
        name,
        count,
        category,
        habitat: "Not provided",
        food: "Not provided",
        image: image || `https://loremflickr.com/700/450/${encodeURIComponent(name)},animal`
    });

    saveAnimals();
    displayAnimals();
    updateStats();

    document.getElementById("animalForm").reset();
    alert("Animal added successfully!");
}

function deleteAnimal(id) {
    if (!confirm("Are you sure you want to delete this animal?")) return;

    animals = animals.filter(animal => animal.id !== id);

    saveAnimals();
    displayAnimals();
    updateStats();
}

searchInput.addEventListener("input", displayAnimals);
categoryFilter.addEventListener("change", displayAnimals);

document.getElementById("animalForm")
    .addEventListener("submit", addAnimal);

displayAnimals();
updateStats();
