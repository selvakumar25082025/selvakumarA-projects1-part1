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

/**
 * RecipeJS - Final Version
 * Features: IIFE, Recursion, LocalStorage, Debouncing, Event Delegation
 */

const RecipeApp = (() => {
  'use strict';

  // ============================================
  // PRIVATE: DATA (The Foundation)
  // ============================================
  const recipes = [
    {
      id: 1,
      title: "Classic Spaghetti Carbonara",
      time: 25,
      difficulty: "easy",
      description: "A creamy Italian pasta dish made with eggs, cheese, and pancetta.",
      category: "pasta",
      ingredients: ["400g spaghetti", "200g pancetta", "4 large eggs", "100g Pecorino Romano", "Black pepper"],
      steps: [
        "Bring a large pot of salted water to boil.",
        "Cook spaghetti according to package directions.",
        {
          text: "Prepare the sauce base",
          substeps: ["Beat eggs in a bowl", "Grate cheese and add to eggs", "Add generous black pepper"]
        },
        "Cook pancetta in a large pan until crispy.",
        "Quickly mix in egg mixture with hot pasta off the heat."
      ]
    },
    {
      id: 2,
      title: "Chicken Tikka Masala",
      time: 45,
      difficulty: "medium",
      description: "Tender chicken pieces in a creamy, spiced tomato sauce.",
      category: "curry",
      ingredients: ["500g Chicken", "Yogurt", "Tikka Spices", "Tomato Puree", "Heavy Cream"],
      steps: [
        "Marinate chicken in yogurt and spices.",
        "Grill chicken until charred.",
        {
          text: "Prepare the Masala",
          substeps: ["Sauté onions and garlic", "Add tomato puree and spices", "Stir in cream"]
        },
        "Combine chicken and sauce."
      ]
    },
    {
        id: 3,
        title: "Homemade Croissants",
        time: 180,
        difficulty: "hard",
        description: "Buttery, flaky French pastries that require patience.",
        category: "baking",
        ingredients: ["Flour", "Cold Butter", "Yeast", "Milk", "Sugar"],
        steps: [
            "Mix dough and let rest.",
            {
                text: "Lamination process",
                substeps: ["Fold butter into dough", "Chill for 30 mins", "Repeat 3 times"]
            },
            "Shape and bake at 200°C."
        ]
    },
    {
        id: 4,
        title: "Greek Salad",
        time: 15,
        difficulty: "easy",
        description: "Fresh vegetables, feta cheese, and olives.",
        category: "salad",
        ingredients: ["Cucumber", "Tomatoes", "Feta", "Olives", "Olive Oil"],
        steps: ["Chop veggies.", "Combine in bowl.", "Top with feta and oil."]
    },
    {
        id: 5,
        title: "Beef Wellington",
        time: 120,
        difficulty: "hard",
        description: "Beef fillet coated with mushroom duxelles wrapped in pastry.",
        category: "meat",
        ingredients: ["Beef Fillet", "Mushrooms", "Puff Pastry", "Prosciutto", "Egg"],
        steps: [
            "Sear the beef.",
            {
                text: "Assembly",
                substeps: ["Spread mushroom duxelles", "Wrap beef in prosciutto", "Encase in pastry"]
            },
            "Bake until golden."
        ]
    },
    {
        id: 6,
        title: "Vegetable Stir Fry",
        time: 20,
        difficulty: "easy",
        description: "Colorful mixed vegetables in a savory sauce.",
        category: "vegetarian",
        ingredients: ["Broccoli", "Peppers", "Soy Sauce", "Ginger", "Garlic"],
        steps: ["Heat oil.", "Stir fry veggies on high heat.", "Add sauce and toss."]
    },
    {
        id: 7,
        title: "Pad Thai",
        time: 30,
        difficulty: "medium",
        description: "Thai stir-fried rice noodles with shrimp and peanuts.",
        category: "noodles",
        ingredients: ["Rice Noodles", "Shrimp", "Tamarind", "Peanuts", "Bean Sprouts"],
        steps: ["Soak noodles.", "Fry shrimp and aromatics.", "Add noodles and sauce."]
    },
    {
        id: 8,
        title: "Margherita Pizza",
        time: 60,
        difficulty: "medium",
        description: "Classic Italian pizza with fresh mozzarella and basil.",
        category: "pizza",
        ingredients: ["Dough", "Tomatoes", "Mozzarella", "Basil", "Olive Oil"],
        steps: ["Roll dough.", "Add toppings.", "Bake at high heat."]
    }
  ];

  // ============================================
  // PRIVATE: STATE
  // ============================================
  let currentFilter = 'all';
  let currentSort = 'none';
  let searchQuery = '';
  let favorites = JSON.parse(localStorage.getItem('recipeFavorites')) || [];
  let debounceTimer;

  // ============================================
  // PRIVATE: DOM REFERENCES
  // ============================================
  const recipeContainer = document.querySelector('#recipe-container');
  const searchInput = document.querySelector('#search-input');
  const clearSearchBtn = document.querySelector('#clear-search');
  const recipeCountDisplay = document.querySelector('#recipe-count');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const sortButtons = document.querySelectorAll('.sort-btn');

  // ============================================
  // PRIVATE: LOGIC & HELPERS
  // ============================================

  // Recursion for nested steps
  const renderSteps = (steps, level = 0) => {
    const listClass = level === 0 ? 'steps-list' : 'substeps-list';
    let html = `<ol class="${listClass}">`;
    steps.forEach(step => {
      if (typeof step === 'string') {
        html += `<li>${step}</li>`;
      } else {
        html += `<li><strong>${step.text}</strong>${renderSteps(step.substeps, level + 1)}</li>`;
      }
    });
    return html + `</ol>`;
  };

  const createRecipeCard = (recipe) => {
    const isFav = favorites.includes(recipe.id);
    return `
      <div class="recipe-card" data-id="${recipe.id}">
        <button class="favorite-btn ${isFav ? 'favorited' : ''}" data-recipe-id="${recipe.id}">
          ${isFav ? '❤️' : '🤍'}
        </button>
        <h3>${recipe.title}</h3>
        <div class="recipe-meta">
          <span>⏱️ ${recipe.time} min</span>
          <span class="difficulty ${recipe.difficulty}">${recipe.difficulty}</span>
        </div>
        <p>${recipe.description}</p>
        <div class="card-actions">
          <button class="toggle-btn" data-recipe-id="${recipe.id}" data-toggle="steps">📋 Steps</button>
          <button class="toggle-btn" data-recipe-id="${recipe.id}" data-toggle="ingredients">🥗 Ingredients</button>
        </div>
        <div class="ingredients-container" data-recipe-id="${recipe.id}">
          <h4>Ingredients</h4>
          <ul>${recipe.ingredients.map(i => `<li>${i}</li>`).join('')}</ul>
        </div>
        <div class="steps-container" data-recipe-id="${recipe.id}">
          <h4>Steps</h4>
          ${renderSteps(recipe.steps)}
        </div>
      </div>`;
  };

  const applyFiltering = () => {
    let results = recipes;

    // Search Filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      results = results.filter(r => 
        r.title.toLowerCase().includes(q) || 
        r.ingredients.some(i => i.toLowerCase().includes(q))
      );
    }

    // Category/Difficulty Filter
    if (currentFilter !== 'all') {
      if (currentFilter === 'favorites') {
        results = results.filter(r => favorites.includes(r.id));
      } else if (currentFilter === 'quick') {
        results = results.filter(r => r.time <= 30);
      } else {
        results = results.filter(r => r.difficulty === currentFilter);
      }
    }

    // Sort
    if (currentSort === 'name') {
      results.sort((a, b) => a.title.localeCompare(b.title));
    } else if (currentSort === 'time') {
      results.sort((a, b) => a.time - b.time);
    }

    return results;
  };

  const updateDisplay = () => {
    const toDisplay = applyFiltering();
    recipeCountDisplay.textContent = `Showing ${toDisplay.length} of ${recipes.length} recipes`;
    
    if (toDisplay.length === 0) {
      recipeContainer.innerHTML = `<p class="no-results">No recipes found matching your criteria.</p>`;
    } else {
      recipeContainer.innerHTML = toDisplay.map(createRecipeCard).join('');
    }

    // Sync active classes for buttons
    filterButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.filter === currentFilter));
    sortButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.sort === currentSort));
  };

  // ============================================
  // PRIVATE: EVENT HANDLERS
  // ============================================
  const handleToggle = (e) => {
    if (!e.target.classList.contains('toggle-btn')) return;
    const { recipeId, toggle } = e.target.dataset;
    const container = recipeContainer.querySelector(`.${toggle}-container[data-recipe-id="${recipeId}"]`);
    container.classList.toggle('visible');
    e.target.textContent = container.classList.contains('visible') ? `Hide ${toggle}` : `Show ${toggle}`;
  };

  const handleFavorite = (e) => {
    if (!e.target.classList.contains('favorite-btn')) return;
    const id = parseInt(e.target.dataset.recipeId);
    if (favorites.includes(id)) {
      favorites = favorites.filter(favId => favId !== id);
    } else {
      favorites.push(id);
    }
    localStorage.setItem('recipeFavorites', JSON.stringify(favorites));
    updateDisplay();
  };

  // ============================================
  // PUBLIC API
  // ============================================
  return {
    init: () => {
      // Search with Debounce
      searchInput.addEventListener('input', (e) => {
        clearSearchBtn.style.display = e.target.value ? 'block' : 'none';
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          searchQuery = e.target.value;
          updateDisplay();
        }, 300);
      });

      clearSearchBtn.addEventListener('click', () => {
        searchInput.value = '';
        searchQuery = '';
        clearSearchBtn.style.display = 'none';
        updateDisplay();
      });

      // Filter/Sort Clicks (Event Delegation on Parent)
      document.querySelector('.controls').addEventListener('click', (e) => {
        if (e.target.dataset.filter) currentFilter = e.target.dataset.filter;
        if (e.target.dataset.sort) currentSort = e.target.dataset.sort;
        updateDisplay();
      });

      // Card Interaction (Event Delegation)
      recipeContainer.addEventListener('click', handleToggle);
      recipeContainer.addEventListener('click', handleFavorite);

      updateDisplay();
      console.log("✅ RecipeApp Ready");
    }
  };
})();

// Start Application
RecipeApp.init();