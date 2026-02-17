// =============================
// Recipe Data (Static for Part 1)
// =============================
const recipes = [
  {
    id: 1,
    title: "Garlic Butter Pasta",
    time: 20,
    difficulty: "easy",
    description: "Simple pasta tossed in garlic butter sauce with parmesan.",
    category: "pasta"
  },
  {
    id: 2,
    title: "Chicken Stir Fry",
    time: 25,
    difficulty: "easy",
    description: "Quick and healthy chicken stir fry with fresh vegetables.",
    category: "stir-fry"
  },
  {
    id: 3,
    title: "Beef Tacos",
    time: 35,
    difficulty: "medium",
    description: "Seasoned beef served in warm tortillas with toppings.",
    category: "mexican"
  },
  {
    id: 4,
    title: "Vegetable Curry",
    time: 50,
    difficulty: "medium",
    description: "Rich and creamy curry loaded with fresh vegetables.",
    category: "curry"
  },
  {
    id: 5,
    title: "Grilled Salmon",
    time: 30,
    difficulty: "medium",
    description: "Perfectly grilled salmon with lemon and herbs.",
    category: "seafood"
  },
  {
    id: 6,
    title: "Beef Wellington",
    time: 90,
    difficulty: "hard",
    description: "Classic dish with tender beef wrapped in puff pastry.",
    category: "gourmet"
  },
  {
    id: 7,
    title: "Homemade Ramen",
    time: 75,
    difficulty: "hard",
    description: "Traditional ramen with slow-cooked broth and toppings.",
    category: "soup"
  },
  {
    id: 8,
    title: "Chocolate Soufflé",
    time: 65,
    difficulty: "hard",
    description: "Light and airy chocolate dessert baked to perfection.",
    category: "dessert"
  }
];

// =============================
// DOM Selection
// =============================
const recipeContainer = document.querySelector("#recipe-container");

// =============================
// Create Recipe Card
// =============================
const createRecipeCard = (recipe) => {
  return `
    <div class="recipe-card" data-id="${recipe.id}">
      <h3>${recipe.title}</h3>
      <div class="recipe-meta">
        <span>⏱️ ${recipe.time} min</span>
        <span class="difficulty ${recipe.difficulty}">
          ${recipe.difficulty}
        </span>
      </div>
      <p>${recipe.description}</p>
    </div>
  `;
};

// =============================
// Render Recipes
// =============================
const renderRecipes = (recipesArray) => {
  const recipesHTML = recipesArray
    .map(recipe => createRecipeCard(recipe))
    .join("");

  recipeContainer.innerHTML = recipesHTML;
};

// =============================
// Initialize App
// =============================
renderRecipes(recipes);

//part2

// ---------------------------
// ORIGINAL DATA (DO NOT MUTATE)
// ---------------------------
const recipes = [
  { name: "Spaghetti Bolognese", difficulty: "Medium", time: 45 },
  { name: "Grilled Cheese Sandwich", difficulty: "Easy", time: 10 },
  { name: "Chicken Curry", difficulty: "Hard", time: 60 },
  { name: "Pancakes", difficulty: "Easy", time: 20 },
  { name: "Caesar Salad", difficulty: "Easy", time: 15 },
  { name: "Beef Stroganoff", difficulty: "Hard", time: 50 },
  { name: "Omelette", difficulty: "Easy", time: 8 },
  { name: "Vegetable Stir Fry", difficulty: "Medium", time: 25 }
];

// ---------------------------
// STATE MANAGEMENT
// ---------------------------
let state = {
  filter: "ALL",
  sort: "NONE"
};

// ---------------------------
// PURE FILTER FUNCTION
// ---------------------------
function filterRecipes(recipeList, filterType) {
  switch (filterType) {
    case "EASY":
      return recipeList.filter(recipe => recipe.difficulty === "Easy");

    case "MEDIUM":
      return recipeList.filter(recipe => recipe.difficulty === "Medium");

    case "HARD":
      return recipeList.filter(recipe => recipe.difficulty === "Hard");

    case "QUICK":
      return recipeList.filter(recipe => recipe.time < 30);

    case "ALL":
    default:
      return recipeList;
  }
}

// ---------------------------
// PURE SORT FUNCTION
// ---------------------------
function sortRecipes(recipeList, sortType) {
  const sortedList = [...recipeList]; // clone to avoid mutation

  switch (sortType) {
    case "NAME":
      return sortedList.sort((a, b) =>
        a.name.localeCompare(b.name)
      );

    case "TIME":
      return sortedList.sort((a, b) =>
        a.time - b.time
      );

    case "NONE":
    default:
      return sortedList;
  }
}

// ---------------------------
// RENDER FUNCTION
// ---------------------------
function renderRecipes(recipeList) {
  const container = document.getElementById("recipeContainer");
  container.innerHTML = "";

  recipeList.forEach(recipe => {
    const card = document.createElement("div");
    card.className = "recipe-card";

    card.innerHTML = `
      <h3>${recipe.name}</h3>
      <p><strong>Difficulty:</strong> ${recipe.difficulty}</p>
      <p><strong>Time:</strong> ${recipe.time} minutes</p>
    `;

    container.appendChild(card);
  });
}

// ---------------------------
// CENTRAL UPDATE FUNCTION
// ---------------------------
function updateDisplay() {
  const filtered = filterRecipes(recipes, state.filter);
  const sorted = sortRecipes(filtered, state.sort);
  renderRecipes(sorted);
}

// ---------------------------
// EVENT LISTENERS
// ---------------------------

// Filter Buttons
document.getElementById("allBtn").addEventListener("click", () => {
  state.filter = "ALL";
  updateDisplay();
});

document.getElementById("easyBtn").addEventListener("click", () => {
  state.filter = "EASY";
  updateDisplay();
});

document.getElementById("mediumBtn").addEventListener("click", () => {
  state.filter = "MEDIUM";
  updateDisplay();
});

document.getElementById("hardBtn").addEventListener("click", () => {
  state.filter = "HARD";
  updateDisplay();
});

document.getElementById("quickBtn").addEventListener("click", () => {
  state.filter = "QUICK";
  updateDisplay();
});

// Sort Buttons
document.getElementById("nameSortBtn").addEventListener("click", () => {
  state.sort = "NAME";
  updateDisplay();
});

document.getElementById("timeSortBtn").addEventListener("click", () => {
  state.sort = "TIME";
  updateDisplay();
});

// ---------------------------
// INITIAL LOAD
// ---------------------------
updateDisplay();

//part3

const RecipeApp = (function() {
  // Recipe data
  const recipes = [
    {
      id: 1,
      title: "Spaghetti Bolognese",
      ingredients: ["Spaghetti", "Ground Beef", "Tomato Sauce", "Onion", "Garlic", "Olive Oil"],
      steps: [
        "Boil spaghetti until al dente",
        {
          step: "Cook sauce",
          substeps: [
            "Heat olive oil in pan",
            "Add onions and garlic, sauté until golden",
            "Add ground beef and cook until browned",
            "Add tomato sauce and simmer 15 mins"
          ]
        },
        "Serve spaghetti with sauce"
      ]
    },
    {
      id: 2,
      title: "Pancakes",
      ingredients: ["Flour", "Milk", "Eggs", "Sugar", "Butter"],
      steps: [
        "Mix flour, milk, eggs, and sugar in a bowl",
        "Heat butter in pan",
        {
          step: "Cook pancakes",
          substeps: [
            "Pour batter into pan",
            "Flip when bubbles appear",
            "Cook other side until golden"
          ]
        },
        "Serve with syrup or toppings"
      ]
    },
    {
      id: 3,
      title: "Salad with Dressing",
      ingredients: ["Lettuce", "Tomatoes", "Cucumber", "Olive Oil", "Lemon", "Salt", "Pepper"],
      steps: [
        "Wash and chop vegetables",
        {
          step: "Make dressing",
          substeps: [
            "Mix olive oil, lemon juice, salt, and pepper",
            {
              step: "Adjust flavor",
              substeps: [
                "Taste and add more lemon if needed",
                "Add more salt if desired"
              ]
            }
          ]
        },
        "Toss vegetables with dressing and serve"
      ]
    }
  ];

  // Cache DOM
  const recipeContainer = document.querySelector("#recipe-container");

  // Recursive function to render steps
  function renderSteps(steps) {
    const ul = document.createElement("ul");
    steps.forEach(item => {
      const li = document.createElement("li");
      if (typeof item === "string") {
        li.textContent = item;
      } else if (item.step && item.substeps) {
        li.textContent = item.step;
        li.appendChild(renderSteps(item.substeps)); // recursion for nested steps
      }
      ul.appendChild(li);
    });
    return ul;
  }

  // Create a single recipe card
  function createRecipeCard(recipe) {
    const card = document.createElement("div");
    card.className = "recipe-card";

    card.innerHTML = `
      <h3>${recipe.title}</h3>
      <button class="toggle-steps">Show Steps</button>
      <button class="toggle-ingredients">Show Ingredients</button>
      <div class="steps-container" style="display:none"></div>
      <div class="ingredients-container" style="display:none"></div>
    `;

    // Event delegation for toggle buttons
    card.addEventListener("click", function(e) {
      if (e.target.classList.contains("toggle-steps")) {
        const stepsDiv = card.querySelector(".steps-container");
        if (stepsDiv.style.display === "none") {
          stepsDiv.innerHTML = "";
          stepsDiv.appendChild(renderSteps(recipe.steps));
          stepsDiv.style.display = "block";
          e.target.textContent = "Hide Steps";
        } else {
          stepsDiv.style.display = "none";
          e.target.textContent = "Show Steps";
        }
      }

      if (e.target.classList.contains("toggle-ingredients")) {
        const ingDiv = card.querySelector(".ingredients-container");
        if (ingDiv.style.display === "none") {
          ingDiv.innerHTML = "<ul>" + recipe.ingredients.map(i => `<li>${i}</li>`).join("") + "</ul>";
          ingDiv.style.display = "block";
          e.target.textContent = "Hide Ingredients";
        } else {
          ingDiv.style.display = "none";
          e.target.textContent = "Show Ingredients";
        }
      }
    });

    return card;
  }

  // Initialize app
  function init() {
    recipeContainer.innerHTML = "";
    recipes.forEach(recipe => {
      recipeContainer.appendChild(createRecipeCard(recipe));
    });
  }

  // Expose only init
  return { init };
})();

// Initialize on DOM load
document.addEventListener("DOMContentLoaded", () => {
  RecipeApp.init();
});