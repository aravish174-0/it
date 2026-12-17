const defaultAnimals = [
    {
        id: 1,
        name: "Lion",
        count: 4,
        category: "Mammals",
        image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=600"
    },
    {
        id: 2,
        name: "Elephant",
        count: 8,
        category: "Mammals",
        image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=600"
    },
    {
        id: 3,
        name: "Tiger",
        count: 5,
        category: "Mammals",
        image: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=600"
    },
    {
        id: 4,
        name: "Giraffe",
        count: 6,
        category: "Mammals",
        image: "https://images.unsplash.com/photo-1547721064-da6cfb341d50?w=600"
    },
    {
        id: 5,
        name: "Peacock",
        count: 10,
        category: "Birds",
        image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=600"
    },
    {
        id: 6,
        name: "Parrot",
        count: 12,
        category: "Birds",
        image: "https://images.unsplash.com/photo-1552728089-4b9f2b2b4e6c?w=600"
    },
    {
        id: 7,
        name: "Crocodile",
        count: 3,
        category: "Reptiles",
        image: "https://images.unsplash.com/photo-1568402102990-bc541580b59f?w=600"
    },
    {
        id: 8,
        name: "Tortoise",
        count: 7,
        category: "Reptiles",
        image: "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=600"
    }
];

// Load saved animals or use sample data
let animals = JSON.parse(localStorage.getItem("zooAnimals")) || defaultAnimals;

const animalGrid = document.getElementById("animalGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

function saveAnimals() {
    localStorage.setItem("zooAnimals", JSON.stringify(animals));
}

function updateStats() {
    const total = animals.reduce((sum, animal) => sum + animal.count, 0);

    document.getElementById("totalAnimals").textContent = total;

    document.getElementById("totalSpecies").textContent =
        animals.length;

    document.getElementById("totalCategories").textContent =
        new Set(animals.map(animal => animal.category)).size;
}

function displayAnimals() {
    const search = searchInput.value.toLowerCase();
    const category = categoryFilter.value;

    const filteredAnimals = animals.filter(animal => {
        const matchesName = animal.name.toLowerCase().includes(search);
        const matchesCategory =
            category === "All" || animal.category === category;

        return matchesName && matchesCategory;
    });

    animalGrid.innerHTML = "";

    if (filteredAnimals.length === 0) {
        animalGrid.innerHTML = "<p>No animals found!</p>";
        return;
    }

    filteredAnimals.forEach(animal => {
        const card = document.createElement("div");
        card.className = "animal-card";

        const img = document.createElement("img");
        img.src = animal.image;
        img.alt = animal.name;
        img.onerror = () => {
            img.src = "https://placehold.co/600x400?text=Animal";
        };

        const info = document.createElement("div");
        info.className = "animal-info";

        const title = document.createElement("h3");
        title.textContent = animal.name;

        const quantity = document.createElement("p");
        quantity.textContent = "Quantity: " + animal.count;

        const type = document.createElement("p");
        type.textContent = "Category: " + animal.category;

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            deleteAnimal(animal.id);
        });

        info.append(title, quantity, type, deleteButton);
        card.append(img, info);
        animalGrid.appendChild(card);
    });
}

function addAnimal(event) {
    event.preventDefault();

    const name = document.getElementById("animalName").value.trim();
    const count = Number(document.getElementById("animalCount").value);
    const category = document.getElementById("animalCategory").value;
    const image = document.getElementById("animalImage").value.trim();

    if (!name || !Number.isInteger(count) || count < 1 || !category) {
        alert("Please enter valid animal details!");
        return;
    }

    const newAnimal = {
        id: Date.now(),
        name: name,
        count: count,
        category: category,
        image: image || "https://placehold.co/600x400?text=Animal"
    };

    animals.push(newAnimal);

    saveAnimals();
    displayAnimals();
    updateStats();

    document.getElementById("animalForm").reset();

    alert("Animal added successfully!");
}

function deleteAnimal(id) {
    const confirmDelete = confirm("Are you sure you want to delete?");

    if (!confirmDelete) return;

    animals = animals.filter(animal => animal.id !== id);

    saveAnimals();
    displayAnimals();
    updateStats();
}

searchInput.addEventListener("input", displayAnimals);
categoryFilter.addEventListener("change", displayAnimals);

document.getElementById("animalForm")
    .addEventListener("submit", addAnimal);

// Start website
displayAnimals();
updateStats();
