const recipes = [
    {
        title: "Shrimp Scampi",
        description: "Garlicky shrimp in white wine butter sauce",
        difficulty: "Easy",
        cuisine: "Seafood",
        image: "https://images.unsplash.com/photo-1625943553852-781c6dd46faa?w=800",
        rating: 4.8,
        reviews: 356,
        prepTime: "10 min",
        cookTime: "15 min",
        servings: "2 people",
        ingredients: [
            "400g large shrimp, peeled",
            "300g linguine pasta",
            "6 cloves garlic, minced",
            "1/2 cup white wine",
            "4 tablespoons butter",
            "2 tablespoons olive oil",
            "Fresh parsley, chopped",
            "Lemon juice and zest",
            "Red pepper flakes"
        ],
        instructions: [
            "Cook linguine according to package directions. Reserve 1 cup pasta water.",
            "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.",
            "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
            "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.",
            "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed."
        ],
        nutrition: {
            calories: "520 kcal",
            protein: "36g",
            carbs: "54g",
            fat: "18g",
            fiber: "3g",
            sodium: "620mg"
        },
        tips: [
            "Don't overcook the shrimp — they only need 2-3 minutes per side.",
            "Use fresh garlic, not the jarred version, for the best flavor.",
            "Reserve pasta water — it helps bind the sauce at the end."
        ]
    },
    {
        title: "Thai Green Curry",
        description: "Vibrant and aromatic curry with vegetables and coconut milk",
        difficulty: "Medium",
        cuisine: "Thai",
        image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800",
        rating: 4.7,
        reviews: 210,
        prepTime: "15 min",
        cookTime: "25 min",
        servings: "4 people",
        ingredients: [
            "2 tbsp green curry paste",
            "400ml coconut milk",
            "300g chicken breast, sliced",
            "1 eggplant, cubed",
            "1 red bell pepper, sliced",
            "Fresh Thai basil leaves",
            "2 tbsp fish sauce",
            "1 tbsp brown sugar"
        ],
        instructions: [
            "Heat curry paste in a pan until fragrant.",
            "Add half the coconut milk and simmer until oil separates.",
            "Add chicken and cook until no longer pink.",
            "Add vegetables, remaining coconut milk, fish sauce, and sugar. Simmer until vegetables are tender.",
            "Stir in Thai basil before serving."
        ],
        nutrition: {
            calories: "480 kcal",
            protein: "28g",
            carbs: "20g",
            fat: "32g",
            fiber: "5g",
            sodium: "780mg"
        },
        tips: [
            "Adjust spice level by using more or less curry paste.",
            "Add vegetables in stages based on cooking time needed.",
            "Fresh Thai basil is essential for authentic flavor.",
            "Use full-fat coconut milk for richest, creamiest sauce."
        ]
    },
    {
        title: "Creamy Spaghetti Carbonara",
        description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
        difficulty: "Easy",
        cuisine: "Italian",
        image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800",
        rating: 4.8,
        reviews: 234,
        prepTime: "15 min",
        cookTime: "20 min",
        servings: "4 people",
        ingredients: [
            "200g spaghetti",
            "100g pancetta, diced",
            "2 whole eggs",
            "50g parmesan cheese, grated",
            "Black pepper, freshly ground",
            "Salt to taste"
        ],
        instructions: [
            "Boil the pasta in salted water until al dente.",
            "Fry the pancetta in a pan until crispy.",
            "Whisk eggs and parmesan together in a bowl.",
            "Off the heat, mix pasta with pancetta, then quickly stir in the egg mixture so it doesn't scramble."
        ],
        nutrition: {
            calories: "560 kcal",
            protein: "24g",
            carbs: "58g",
            fat: "26g",
            fiber: "2g",
            sodium: "540mg"
        },
        tips: [
            "Take the pan off the heat before adding the eggs so they don't scramble.",
            "Save some pasta water to loosen the sauce if it's too thick.",
            "Use freshly grated parmesan, not the pre-shredded kind."
        ]
    }
];


function renderRecipe(recipe) {
    const ingredientsHTML = recipe.ingredients
        .map((item, i) => `<li class="ingredient-item"><span class="ingredient-num">${i + 1}</span> ${item}</li>`)
        .join("");

    const instructionsHTML = recipe.instructions
        .map((step, i) => `<li><span class="ingredient-num">${i + 1}</span> ${step}</li>`)
        .join("");

    const tipsHTML = recipe.tips
        .map(tip => `<li><span class="tip-check"><i class="bi bi-check-lg"></i></span> ${tip}</li>`)
        .join("");

    document.getElementById("app").innerHTML = `
    <div class="recipe-card mx-auto">

      <div class="recipe-image-col">
        <img src="${recipe.image}" class="recipe-img" alt="${recipe.title}">

        <span class="badge rating-badge">
          <i class="bi bi-star-fill text-warning"></i> ${recipe.rating}
          <span class="text-muted fw-normal">(${recipe.reviews} reviews)</span>
        </span>

        <div class="meta-overlay">
          <div class="meta-item">
            <div class="meta-icon-circle meta-icon-prep"><i class="bi bi-clock"></i></div>
            <div class="small text-muted">Prep Time</div>
            <div class="fw-bold">${recipe.prepTime}</div>
          </div>
          <div class="meta-item">
            <div class="meta-icon-circle meta-icon-cook"><i class="bi bi-fire"></i></div>
            <div class="small text-muted">Cook Time</div>
            <div class="fw-bold">${recipe.cookTime}</div>
          </div>
          <div class="meta-item">
            <div class="meta-icon-circle meta-icon-servings"><i class="bi bi-people-fill"></i></div>
            <div class="small text-muted">Servings</div>
            <div class="fw-bold">${recipe.servings}</div>
          </div>
        </div>
      </div>

      <div class="recipe-content-col">

        <div class="d-flex justify-content-between align-items-start mb-3">
          <div class="d-flex gap-2">
            <span class="badge badge-easy">${recipe.difficulty}</span>
            <span class="badge badge-cuisine">${recipe.cuisine}</span>
          </div>
          <div class="d-flex gap-2">
            <button class="icon-btn"><i class="bi bi-bookmark"></i></button>
            <button class="icon-btn"><i class="bi bi-share-fill"></i></button>
          </div>
        </div>

        <h2 class="fw-bold">${recipe.title}</h2>
        <p class="text-muted mb-4">${recipe.description}</p>

        <ul class="nav recipe-tabs mb-3" id="recipeTabs" role="tablist">
          <li class="nav-item">
            <button class="nav-link active" data-bs-toggle="tab" data-bs-target="#ingredients" type="button">
              <i class="bi bi-list-check"></i> Ingredients
            </button>
          </li>
          <li class="nav-item">
            <button class="nav-link" data-bs-toggle="tab" data-bs-target="#instructions" type="button">
              <i class="bi bi-journal-text"></i> Instructions
            </button>
          </li>
          <li class="nav-item">
            <button class="nav-link" data-bs-toggle="tab" data-bs-target="#nutrition" type="button">
              <i class="bi bi-pie-chart"></i> Nutrition
            </button>
          </li>
          <li class="nav-item">
            <button class="nav-link" data-bs-toggle="tab" data-bs-target="#tips" type="button">
              <i class="bi bi-lightbulb"></i> Chef's Tips
            </button>
          </li>
        </ul>

        <div class="tab-content mb-4">
          <div class="tab-pane fade show active" id="ingredients">
            <ul class="ingredient-list">${ingredientsHTML}</ul>
          </div>
          <div class="tab-pane fade" id="instructions">
            <ol class="instructions-list">${instructionsHTML}</ol>
          </div>
          <div class="tab-pane fade" id="nutrition">
            <div class="nutrition-grid">
              <div class="nutrition-card">
                <span class="nutrition-icon bg-calories"><i class="bi bi-fire"></i></span>
                <span class="flex-grow-1 ms-2">Calories</span> <strong>${recipe.nutrition.calories}</strong>
              </div>
              <div class="nutrition-card">
                <span class="nutrition-icon bg-protein"><i class="bi bi-lightning-charge"></i></span>
                <span class="flex-grow-1 ms-2">Protein</span> <strong>${recipe.nutrition.protein}</strong>
              </div>
              <div class="nutrition-card">
                <span class="nutrition-icon bg-carbs"><i class="bi bi-egg"></i></span>
                <span class="flex-grow-1 ms-2">Carbohydrates</span> <strong>${recipe.nutrition.carbs}</strong>
              </div>
              <div class="nutrition-card">
                <span class="nutrition-icon bg-fat"><i class="bi bi-droplet"></i></span>
                <span class="flex-grow-1 ms-2">Fat</span> <strong>${recipe.nutrition.fat}</strong>
              </div>
              <div class="nutrition-card">
                <span class="nutrition-icon bg-fiber"><i class="bi bi-flower1"></i></span>
                <span class="flex-grow-1 ms-2">Fiber</span> <strong>${recipe.nutrition.fiber}</strong>
              </div>
              <div class="nutrition-card">
                <span class="nutrition-icon bg-sodium"><i class="bi bi-grid-3x3-gap"></i></span>
                <span class="flex-grow-1 ms-2">Sodium</span> <strong>${recipe.nutrition.sodium}</strong>
              </div>
            </div>
          </div>
          <div class="tab-pane fade" id="tips">
            <ul class="tips-list">${tipsHTML}</ul>
          </div>
        </div>

        <button class="btn btn-try-another" id="tryAnotherBtn">
          <i class="bi bi-arrow-repeat"></i> Try Another Recipe
        </button>

      </div>
    </div>
  `;
}


renderRecipe(recipes[0]);