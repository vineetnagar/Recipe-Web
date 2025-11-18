// Wait for DOM to be fully loaded
document.addEventListener("DOMContentLoaded", () => {
  // Mode toggle functionality (only for index.html)
  const modeBtn = document.querySelector("#btn-mode");
  const heroBtn = document.querySelector(".hero-btn");
  let currMode = localStorage.getItem("theme") || "dark";

  const applyTheme = (mode) => {
    if (mode === "light") {
      document.body.classList.add("light-mode");
      if (modeBtn) modeBtn.textContent = "Dark Mode";
    } else {
      document.body.classList.remove("light-mode");
      if (modeBtn) modeBtn.textContent = "Light Mode";
    }
  };

  applyTheme(currMode);

  if (modeBtn) {
    modeBtn.addEventListener("click", () => {
      currMode = currMode === "dark" ? "light" : "dark";
      applyTheme(currMode);
      localStorage.setItem("theme", currMode);
      console.log(currMode);
    });
  }

  if (heroBtn) {
    heroBtn.addEventListener("click", () => {
      window.location.href = "recipies.html";
    });
  }

  const featuredModalConfigs = [
    { triggerId: "biryani", recipeId: 11, modalId: "modal-featured-biryani" },
    { triggerId: "cookies", recipeId: 3, modalId: "modal-featured-cookies" },
    { triggerId: "kebabs", recipeId: 14, modalId: "modal-featured-kebabs" },
  ];

  const featuredRecipeCache = new Map();

  const fetchFeaturedRecipe = async (recipeId) => {
    if (featuredRecipeCache.has(recipeId)) {
      return featuredRecipeCache.get(recipeId);
    }
    const response = await fetch(`https://dummyjson.com/recipes/${recipeId}`);
    const data = await response.json();
    featuredRecipeCache.set(recipeId, data);
    return data;
  };

  const populateFeaturedModal = (modal, data) => {
    const title = modal.querySelector(".featured-title");
    const calories = modal.querySelector(".featured-calories");
    const prep = modal.querySelector(".featured-prep");
    const servings = modal.querySelector(".featured-servings");
    const ingredientsList = modal.querySelector(".featured-ingredients");
    const instructionsList = modal.querySelector(".featured-instructions");

    if (title) title.textContent = data.name;
    if (calories)
      calories.textContent = `Calories per serving: ${data.caloriesPerServing}`;
    if (prep)
      prep.textContent = `Preparation time: ${data.prepTimeMinutes} minutes`;
    if (servings) servings.textContent = `Servings: ${data.servings}`;

    if (ingredientsList) {
      ingredientsList.innerHTML = data.ingredients
        .map((item) => `<li>${item}</li>`)
        .join("");
    }

    if (instructionsList) {
      instructionsList.innerHTML = data.instructions
        .map((step) => `<li>${step}</li>`)
        .join("");
    }
  };

  featuredModalConfigs.forEach(({ triggerId, recipeId, modalId }) => {
    const trigger = document.getElementById(triggerId);
    const modal = document.getElementById(modalId);

    if (!trigger || !modal) return;

    trigger.addEventListener("click", async () => {
      try {
        const data = await fetchFeaturedRecipe(recipeId);
        populateFeaturedModal(modal, data);
        modal.style.display = "flex";
      } catch (error) {
        console.error("Could not load featured recipe:", error);
      }
    });
  });

  let recipeBoxes = document.querySelectorAll("[data-modal]");

  recipeBoxes.forEach((recipeBox) => {
    recipeBox.addEventListener("click", (e) => {
      let modalId = recipeBox.getAttribute("data-modal");
      let modal = document.getElementById(modalId);

      if (modal) {
        modal.style.display = "flex";
      }
    });
  });

  let closeButtons = document.querySelectorAll(".close-btn");
  closeButtons.forEach((closeBtn) => {
    closeBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      let modal = closeBtn.closest(".modal");
      if (modal) {
        modal.style.display = "none";
        console.log("Modal closed");
      }
    });
  });

  window.addEventListener("click", (event) => {
    if (event.target.classList.contains("modal")) {
      event.target.style.display = "none";
    }
  });

  const getRecipe1 = async () => {
    let response = await fetch("https://dummyjson.com/recipes/1");
    let data = await response.json();
    let calories = document.querySelector(".calories1");
    let cookTime = document.querySelector(".cookTime1");
    let cuisine = document.querySelector(".cuisine1");
    let ingredients = document.querySelector(".ingredients1");
    let instructions = document.querySelector(".instructions1");
    let prepTime = document.querySelector(".prepTime1");
    let serving = document.querySelector(".serving1");

    calories.innerHTML = `Calories per serving: ${data.caloriesPerServing}`;
    cookTime.innerHTML = `Cook Time minutes: ${data.cookTimeMinutes}`;
    cuisine.innerHTML = `Cuisine: ${data.cuisine}`;
    ingredients.innerHTML = `Ingredients: ${data.ingredients.join("<li>")}`;
    instructions.innerHTML = `Instructions:<br> ${data.instructions.join(
      "<li>"
    )}`;
    prepTime.innerHTML = `Preperation time: ${data.prepTimeMinutes}`;
    serving.innerHTML = `Servings: ${data.servings.join()}`;

    console.error("Error fetching recipe data:", error);
  };

  getRecipe1();
});

const getRecipe2 = async () => {
  let response = await fetch("https://dummyjson.com/recipes/2");
  let data = await response.json();
  let pizzaIng = document.querySelector(".calories2");
  let cookTime = document.querySelector(".cookTime2");
  let cuisine = document.querySelector(".cuisine2");
  let ingredients = document.querySelector(".ingredients2");
  let instructions = document.querySelector(".instructions2");
  let prepTime = document.querySelector(".prepTime2");
  let serving = document.querySelector(".serving2");

  pizzaIng.innerHTML = `Calories per serving: ${data.caloriesPerServing}`;
  cookTime.innerHTML = `Cook Time minutes: ${data.cookTimeMinutes}`;
  cuisine.innerHTML = `Cuisine: ${data.cuisine}`;
  ingredients.innerHTML = `Ingredients: ${data.ingredients.join("<li>")}`;
  instructions.innerHTML = `Instructions:<br> ${data.instructions.join(
    "<li>"
  )}`;
  prepTime.innerHTML = `Preperation time: ${data.prepTimeMinutes}`;
  serving.innerHTML = `Servings: ${data.servings.join()}`;

  console.error("Error fetching recipe data:", error);
};

getRecipe2();

const getRecipe3 = async () => {
  let response = await fetch("https://dummyjson.com/recipes/3");
  let data = await response.json();
  let pizzaIng = document.querySelector(".calories3");
  let cookTime = document.querySelector(".cookTime3");
  let cuisine = document.querySelector(".cuisine3");
  let ingredients = document.querySelector(".ingredients3");
  let instructions = document.querySelector(".instructions3");
  let prepTime = document.querySelector(".prepTime3");
  pizzaIng.innerHTML = `Calories per serving: ${data.caloriesPerServing}`;
  cookTime.innerHTML = `Cook Time minutes: ${data.cookTimeMinutes}`;
  cuisine.innerHTML = `Cuisine: ${data.cuisine}`;
  ingredients.innerHTML = `Ingredients: ${data.ingredients.join("<li>")}`;
  instructions.innerHTML = `Instructions:<br> ${data.instructions.join(
    "<li>"
  )}`;
  prepTime.innerHTML = `Preperation time: ${data.prepTimeMinutes}`;
  console.error("Error fetching recipe data:", error);
};

getRecipe3();

const getRecipe4 = async () => {
  let response = await fetch("https://dummyjson.com/recipes/4");
  let data = await response.json();
  let pizzaIng = document.querySelector(".calories4");
  let cookTime = document.querySelector(".cookTime4");
  let cuisine = document.querySelector(".cuisine4");
  let ingredients = document.querySelector(".ingredients4");
  let instructions = document.querySelector(".instructions4");
  let prepTime = document.querySelector(".prepTime4");

  pizzaIng.innerHTML = `Calories per serving: ${data.caloriesPerServing}`;
  cookTime.innerHTML = `Cook Time minutes: ${data.cookTimeMinutes}`;
  cuisine.innerHTML = `Cuisine: ${data.cuisine}`;
  ingredients.innerHTML = `Ingredients: ${data.ingredients.join("<li>")}`;
  instructions.innerHTML = `Instructions:<br> ${data.instructions.join(
    "<li>"
  )}`;
  prepTime.innerHTML = `Preperation time: ${data.prepTimeMinutes}`;

  console.error("Error fetching recipe data:", error);
};

getRecipe4();

const getRecipe5 = async () => {
  let response = await fetch("https://dummyjson.com/recipes/5");
  let data = await response.json();
  let pizzaIng = document.querySelector(".calories5");
  let cookTime = document.querySelector(".cookTime5");
  let cuisine = document.querySelector(".cuisine5");
  let ingredients = document.querySelector(".ingredients5");
  let instructions = document.querySelector(".instructions5");
  let prepTime = document.querySelector(".prepTime5");

  pizzaIng.innerHTML = `Calories per serving: ${data.caloriesPerServing}`;
  cookTime.innerHTML = `Cook Time minutes: ${data.cookTimeMinutes}`;
  cuisine.innerHTML = `Cuisine: ${data.cuisine}`;
  ingredients.innerHTML = `Ingredients: ${data.ingredients.join("<li>")}`;
  instructions.innerHTML = `Instructions:<br> ${data.instructions.join(
    "<li>"
  )}`;
  prepTime.innerHTML = `Preperation time: ${data.prepTimeMinutes}`;

  console.error("Error fetching recipe data:", error);
};

getRecipe5();

const getRecipe6 = async () => {
  let response = await fetch("https://dummyjson.com/recipes/6");
  let data = await response.json();
  let pizzaIng = document.querySelector(".calories6");
  let cookTime = document.querySelector(".cookTime6");
  let cuisine = document.querySelector(".cuisine6");
  let ingredients = document.querySelector(".ingredients6");
  let instructions = document.querySelector(".instructions6");
  let prepTime = document.querySelector(".prepTime6");

  pizzaIng.innerHTML = `Calories per serving: ${data.caloriesPerServing}`;
  cookTime.innerHTML = `Cook Time minutes: ${data.cookTimeMinutes}`;
  cuisine.innerHTML = `Cuisine: ${data.cuisine}`;
  ingredients.innerHTML = `Ingredients: ${data.ingredients.join("<li>")}`;
  instructions.innerHTML = `Instructions:<br> ${data.instructions.join(
    "<li>"
  )}`;
  prepTime.innerHTML = `Preperation time: ${data.prepTimeMinutes}`;

  console.error("Error fetching recipe data:", error);
};

getRecipe6();

const getRecipe7 = async () => {
  let response = await fetch("https://dummyjson.com/recipes/7");
  let data = await response.json();
  let pizzaIng = document.querySelector(".calories7");
  let cookTime = document.querySelector(".cookTime7");
  let cuisine = document.querySelector(".cuisine7");
  let ingredients = document.querySelector(".ingredients7");
  let instructions = document.querySelector(".instructions7");
  let prepTime = document.querySelector(".prepTime7");

  pizzaIng.innerHTML = `Calories per serving: ${data.caloriesPerServing}`;
  cookTime.innerHTML = `Cook Time minutes: ${data.cookTimeMinutes}`;
  cuisine.innerHTML = `Cuisine: ${data.cuisine}`;
  ingredients.innerHTML = `Ingredients: ${data.ingredients.join("<li>")}`;
  instructions.innerHTML = `Instructions:<br> ${data.instructions.join(
    "<li>"
  )}`;
  prepTime.innerHTML = `Preperation time: ${data.prepTimeMinutes}`;

  console.error("Error fetching recipe data:", error);
};

getRecipe7();

const getRecipe8 = async () => {
  let response = await fetch("https://dummyjson.com/recipes/8");
  let data = await response.json();
  let pizzaIng = document.querySelector(".calories8");
  let cookTime = document.querySelector(".cookTime8");
  let cuisine = document.querySelector(".cuisine8");
  let ingredients = document.querySelector(".ingredients8");
  let instructions = document.querySelector(".instructions8");
  let prepTime = document.querySelector(".prepTime8");

  pizzaIng.innerHTML = `Calories per serving: ${data.caloriesPerServing}`;
  cookTime.innerHTML = `Cook Time minutes: ${data.cookTimeMinutes}`;
  cuisine.innerHTML = `Cuisine: ${data.cuisine}`;
  ingredients.innerHTML = `Ingredients: ${data.ingredients.join("<li>")}`;
  instructions.innerHTML = `Instructions:<br> ${data.instructions.join(
    "<li>"
  )}`;
  prepTime.innerHTML = `Preperation time: ${data.prepTimeMinutes}`;

  console.error("Error fetching recipe data:", error);
};

getRecipe8();

const getRecipe9 = async () => {
  let response = await fetch("https://dummyjson.com/recipes/9");
  let data = await response.json();
  let pizzaIng = document.querySelector(".calories9");
  let cookTime = document.querySelector(".cookTime9");
  let cuisine = document.querySelector(".cuisine9");
  let ingredients = document.querySelector(".ingredients9");
  let instructions = document.querySelector(".instructions9");
  let prepTime = document.querySelector(".prepTime9");

  pizzaIng.innerHTML = `Calories per serving: ${data.caloriesPerServing}`;
  cookTime.innerHTML = `Cook Time minutes: ${data.cookTimeMinutes}`;
  cuisine.innerHTML = `Cuisine: ${data.cuisine}`;
  ingredients.innerHTML = `Ingredients: ${data.ingredients.join("<li>")}`;
  instructions.innerHTML = `Instructions:<br> ${data.instructions.join(
    "<li>"
  )}`;
  prepTime.innerHTML = `Preperation time: ${data.prepTimeMinutes}`;

  console.error("Error fetching recipe data:", error);
};

getRecipe9();

const getRecipe10 = async () => {
  let response = await fetch("https://dummyjson.com/recipes/10");
  let data = await response.json();
  let pizzaIng = document.querySelector(".calories10");
  let cookTime = document.querySelector(".cookTime10");
  let cuisine = document.querySelector(".cuisine10");
  let ingredients = document.querySelector(".ingredients10");
  let instructions = document.querySelector(".instructions10");
  let prepTime = document.querySelector(".prepTime10");

  pizzaIng.innerHTML = `Calories per serving: ${data.caloriesPerServing}`;
  cookTime.innerHTML = `Cook Time minutes: ${data.cookTimeMinutes}`;
  cuisine.innerHTML = `Cuisine: ${data.cuisine}`;
  ingredients.innerHTML = `Ingredients: ${data.ingredients.join("<li>")}`;
  instructions.innerHTML = `Instructions:<br> ${data.instructions.join(
    "<li>"
  )}`;
  prepTime.innerHTML = `Preperation time: ${data.prepTimeMinutes}`;

  console.error("Error fetching recipe data:", error);
};

getRecipe10();

const getRecipe11 = async () => {
  let response = await fetch("https://dummyjson.com/recipes/11");
  let data = await response.json();
  let pizzaIng = document.querySelector(".calories11");
  let cookTime = document.querySelector(".cookTime11");
  let cuisine = document.querySelector(".cuisine11");
  let ingredients = document.querySelector(".ingredients11");
  let instructions = document.querySelector(".instructions11");
  let prepTime = document.querySelector(".prepTime11");

  pizzaIng.innerHTML = `Calories per serving: ${data.caloriesPerServing}`;
  cookTime.innerHTML = `Cook Time minutes: ${data.cookTimeMinutes}`;
  cuisine.innerHTML = `Cuisine: ${data.cuisine}`;
  ingredients.innerHTML = `Ingredients: ${data.ingredients.join("<li>")}`;
  instructions.innerHTML = `Instructions:<br> ${data.instructions.join(
    "<li>"
  )}`;
  prepTime.innerHTML = `Preperation time: ${data.prepTimeMinutes}`;

  console.error("Error fetching recipe data:", error);
};

getRecipe11();

const getRecipe12 = async () => {
  let response = await fetch("https://dummyjson.com/recipes/12");
  let data = await response.json();
  let pizzaIng = document.querySelector(".calories12");
  let cookTime = document.querySelector(".cookTime12");
  let cuisine = document.querySelector(".cuisine12");
  let ingredients = document.querySelector(".ingredients12");
  let instructions = document.querySelector(".instructions12");
  let prepTime = document.querySelector(".prepTime12");

  pizzaIng.innerHTML = `Calories per serving: ${data.caloriesPerServing}`;
  cookTime.innerHTML = `Cook Time minutes: ${data.cookTimeMinutes}`;
  cuisine.innerHTML = `Cuisine: ${data.cuisine}`;
  ingredients.innerHTML = `Ingredients: ${data.ingredients.join("<li>")}`;
  instructions.innerHTML = `Instructions:<br> ${data.instructions.join(
    "<li>"
  )}`;
  prepTime.innerHTML = `Preperation time: ${data.prepTimeMinutes}`;

  console.error("Error fetching recipe data:", error);
};

getRecipe12();

const getRecipe13 = async () => {
  let response = await fetch("https://dummyjson.com/recipes/13");
  let data = await response.json();
  let pizzaIng = document.querySelector(".calories13");
  let cookTime = document.querySelector(".cookTime13");
  let cuisine = document.querySelector(".cuisine13");
  let ingredients = document.querySelector(".ingredients13");
  let instructions = document.querySelector(".instructions13");
  let prepTime = document.querySelector(".prepTime13");

  pizzaIng.innerHTML = `Calories per serving: ${data.caloriesPerServing}`;
  cookTime.innerHTML = `Cook Time minutes: ${data.cookTimeMinutes}`;
  cuisine.innerHTML = `Cuisine: ${data.cuisine}`;
  ingredients.innerHTML = `Ingredients: ${data.ingredients.join("<li>")}`;
  instructions.innerHTML = `Instructions:<br> ${data.instructions.join(
    "<li>"
  )}`;
  prepTime.innerHTML = `Preperation time: ${data.prepTimeMinutes}`;

  console.error("Error fetching recipe data:", error);
};

getRecipe13();

const getRecipe14 = async () => {
  let response = await fetch("https://dummyjson.com/recipes/14");
  let data = await response.json();
  let pizzaIng = document.querySelector(".calories14");
  let cookTime = document.querySelector(".cookTime14");
  let cuisine = document.querySelector(".cuisine14");
  let ingredients = document.querySelector(".ingredients14");
  let instructions = document.querySelector(".instructions14");
  let prepTime = document.querySelector(".prepTime14");

  pizzaIng.innerHTML = `Calories per serving: ${data.caloriesPerServing}`;
  cookTime.innerHTML = `Cook Time minutes: ${data.cookTimeMinutes}`;
  cuisine.innerHTML = `Cuisine: ${data.cuisine}`;
  ingredients.innerHTML = `Ingredients: ${data.ingredients.join("<li>")}`;
  instructions.innerHTML = `Instructions:<br> ${data.instructions.join(
    "<li>"
  )}`;
  prepTime.innerHTML = `Preperation time: ${data.prepTimeMinutes}`;

  console.error("Error fetching recipe data:", error);
};

getRecipe14();

const getRecipe15 = async () => {
  let response = await fetch("https://dummyjson.com/recipes/15");
  let data = await response.json();
  let pizzaIng = document.querySelector(".calories15");
  let cookTime = document.querySelector(".cookTime15");
  let cuisine = document.querySelector(".cuisine15");
  let ingredients = document.querySelector(".ingredients15");
  let instructions = document.querySelector(".instructions15");
  let prepTime = document.querySelector(".prepTime15");

  pizzaIng.innerHTML = `Calories per serving: ${data.caloriesPerServing}`;
  cookTime.innerHTML = `Cook Time minutes: ${data.cookTimeMinutes}`;
  cuisine.innerHTML = `Cuisine: ${data.cuisine}`;
  ingredients.innerHTML = `Ingredients: ${data.ingredients.join("<li>")}`;
  instructions.innerHTML = `Instructions:<br> ${data.instructions.join(
    "<li>"
  )}`;
  prepTime.innerHTML = `Preperation time: ${data.prepTimeMinutes}`;

  console.error("Error fetching recipe data:", error);
};

getRecipe15();

const getRecipe16 = async () => {
  let response = await fetch("https://dummyjson.com/recipes/15");
  let data = await response.json();
  let pizzaIng = document.querySelector(".calories16");
  let cookTime = document.querySelector(".cookTime16");
  let cuisine = document.querySelector(".cuisine16");
  let ingredients = document.querySelector(".ingredients16");
  let instructions = document.querySelector(".instructions16");
  let prepTime = document.querySelector(".prepTime16");

  pizzaIng.innerHTML = `Calories per serving: ${data.caloriesPerServing}`;
  cookTime.innerHTML = `Cook Time minutes: ${data.cookTimeMinutes}`;
  cuisine.innerHTML = `Cuisine: ${data.cuisine}`;
  ingredients.innerHTML = `Ingredients: ${data.ingredients.join("<li>")}`;
  instructions.innerHTML = `Instructions:<br> ${data.instructions.join(
    "<li>"
  )}`;
  prepTime.innerHTML = `Preperation time: ${data.prepTimeMinutes}`;
};

getRecipe16();

const getRecipe17 = async () => {
  let response = await fetch("https://dummyjson.com/recipes/17");
  let data = await response.json();
  let pizzaIng = document.querySelector(".calories17");
  let cookTime = document.querySelector(".cookTime17");
  let cuisine = document.querySelector(".cuisine17");
  let ingredients = document.querySelector(".ingredients17");
  let instructions = document.querySelector(".instructions17");
  let prepTime = document.querySelector(".prepTime17");

  pizzaIng.innerHTML = `Calories per serving: ${data.caloriesPerServing}`;
  cookTime.innerHTML = `Cook Time minutes: ${data.cookTimeMinutes}`;
  cuisine.innerHTML = `Cuisine: ${data.cuisine}`;
  ingredients.innerHTML = `Ingredients: ${data.ingredients.join("<li>")}`;
  instructions.innerHTML = `Instructions:<br> ${data.instructions.join(
    "<li>"
  )}`;
  prepTime.innerHTML = `Preperation time: ${data.prepTimeMinutes}`;

  console.error("Error fetching recipe data:", error);
};

getRecipe17();
const getRecipe18 = async () => {
  let response = await fetch("https://dummyjson.com/recipes/18");
  let data = await response.json();
  let pizzaIng = document.querySelector(".calories18");
  let cookTime = document.querySelector(".cookTime18");
  let cuisine = document.querySelector(".cuisine18");
  let ingredients = document.querySelector(".ingredients18");
  let instructions = document.querySelector(".instructions18");
  let prepTime = document.querySelector(".prepTime18");

  pizzaIng.innerHTML = `Calories per serving: ${data.caloriesPerServing}`;
  cookTime.innerHTML = `Cook Time minutes: ${data.cookTimeMinutes}`;
  cuisine.innerHTML = `Cuisine: ${data.cuisine}`;
  ingredients.innerHTML = `Ingredients: ${data.ingredients.join("<li>")}`;
  instructions.innerHTML = `Instructions:<br> ${data.instructions.join(
    "<li>"
  )}`;
  prepTime.innerHTML = `Preperation time: ${data.prepTimeMinutes}`;

  console.error("Error fetching recipe data:", error);
};

getRecipe18();

const getRecipe19 = async () => {
  let response = await fetch("https://dummyjson.com/recipes/19");
  let data = await response.json();
  let pizzaIng = document.querySelector(".calories19");
  let cookTime = document.querySelector(".cookTime19");
  let cuisine = document.querySelector(".cuisine19");
  let ingredients = document.querySelector(".ingredients19");
  let instructions = document.querySelector(".instructions19");
  let prepTime = document.querySelector(".prepTime19");

  pizzaIng.innerHTML = `Calories per serving: ${data.caloriesPerServing}`;
  cookTime.innerHTML = `Cook Time minutes: ${data.cookTimeMinutes}`;
  cuisine.innerHTML = `Cuisine: ${data.cuisine}`;
  ingredients.innerHTML = `Ingredients: ${data.ingredients.join("<li>")}`;
  instructions.innerHTML = `Instructions:<br> ${data.instructions.join(
    "<li>"
  )}`;
  prepTime.innerHTML = `Preperation time: ${data.prepTimeMinutes}`;

  console.error("Error fetching recipe data:", error);
};

getRecipe19();

const getRecipe20 = async () => {
  let response = await fetch("https://dummyjson.com/recipes/20");
  let data = await response.json();
  let pizzaIng = document.querySelector(".calories20");
  let cookTime = document.querySelector(".cookTime20");
  let cuisine = document.querySelector(".cuisine20");
  let ingredients = document.querySelector(".ingredients20");
  let instructions = document.querySelector(".instructions20");
  let prepTime = document.querySelector(".prepTime20");

  pizzaIng.innerHTML = `Calories per serving: ${data.caloriesPerServing}`;
  cookTime.innerHTML = `Cook Time minutes: ${data.cookTimeMinutes}`;
  cuisine.innerHTML = `Cuisine: ${data.cuisine}`;
  ingredients.innerHTML = `Ingredients: ${data.ingredients.join("<li>")}`;
  instructions.innerHTML = `Instructions:<br> ${data.instructions.join(
    "<li>"
  )}`;
  prepTime.innerHTML = `Preperation time: ${data.prepTimeMinutes}`;

  console.error("Error fetching recipe data:", error);
};

getRecipe20();

const getRecipe21 = async () => {
  let response = await fetch("https://dummyjson.com/recipes/21");
  let data = await response.json();
  let pizzaIng = document.querySelector(".calories21");
  let cookTime = document.querySelector(".cookTime21");
  let cuisine = document.querySelector(".cuisine21");
  let ingredients = document.querySelector(".ingredients21");
  let instructions = document.querySelector(".instructions21");
  let prepTime = document.querySelector(".prepTime21");

  pizzaIng.innerHTML = `Calories per serving: ${data.caloriesPerServing}`;
  cookTime.innerHTML = `Cook Time minutes: ${data.cookTimeMinutes}`;
  cuisine.innerHTML = `Cuisine: ${data.cuisine}`;
  ingredients.innerHTML = `Ingredients: ${data.ingredients.join("<li>")}`;
  instructions.innerHTML = `Instructions:<br> ${data.instructions.join(
    "<li>"
  )}`;
  prepTime.innerHTML = `Preperation time: ${data.prepTimeMinutes}`;

  console.error("Error fetching recipe data:", error);
};

getRecipe21();

const getRecipe22 = async () => {
  let response = await fetch("https://dummyjson.com/recipes/22");
  let data = await response.json();
  let pizzaIng = document.querySelector(".calories22");
  let cookTime = document.querySelector(".cookTime22");
  let cuisine = document.querySelector(".cuisine22");
  let ingredients = document.querySelector(".ingredients22");
  let instructions = document.querySelector(".instructions22");
  let prepTime = document.querySelector(".prepTime22");

  pizzaIng.innerHTML = `Calories per serving: ${data.caloriesPerServing}`;
  cookTime.innerHTML = `Cook Time minutes: ${data.cookTimeMinutes}`;
  cuisine.innerHTML = `Cuisine: ${data.cuisine}`;
  ingredients.innerHTML = `Ingredients: ${data.ingredients.join("<li>")}`;
  instructions.innerHTML = `Instructions:<br> ${data.instructions.join(
    "<li>"
  )}`;
  prepTime.innerHTML = `Preperation time: ${data.prepTimeMinutes}`;

  console.error("Error fetching recipe data:", error);
};

getRecipe22();

const getRecipe23 = async () => {
  let response = await fetch("https://dummyjson.com/recipes/23");
  let data = await response.json();
  let pizzaIng = document.querySelector(".calories23");
  let cookTime = document.querySelector(".cookTime23");
  let cuisine = document.querySelector(".cuisine23");
  let ingredients = document.querySelector(".ingredients23");
  let instructions = document.querySelector(".instructions23");
  let prepTime = document.querySelector(".prepTime23");

  pizzaIng.innerHTML = `Calories per serving: ${data.caloriesPerServing}`;
  cookTime.innerHTML = `Cook Time minutes: ${data.cookTimeMinutes}`;
  cuisine.innerHTML = `Cuisine: ${data.cuisine}`;
  ingredients.innerHTML = `Ingredients: ${data.ingredients.join("<li>")}`;
  instructions.innerHTML = `Instructions:<br> ${data.instructions.join(
    "<li>"
  )}`;
  prepTime.innerHTML = `Preperation time: ${data.prepTimeMinutes}`;

  console.error("Error fetching recipe data:", error);
};

getRecipe23();

const getRecipe24 = async () => {
  let response = await fetch("https://dummyjson.com/recipes/24");
  let data = await response.json();
  let pizzaIng = document.querySelector(".calories24");
  let cookTime = document.querySelector(".cookTime24");
  let cuisine = document.querySelector(".cuisine24");
  let ingredients = document.querySelector(".ingredients24");
  let instructions = document.querySelector(".instructions24");
  let prepTime = document.querySelector(".prepTime24");

  pizzaIng.innerHTML = `Calories per serving: ${data.caloriesPerServing}`;
  cookTime.innerHTML = `Cook Time minutes: ${data.cookTimeMinutes}`;
  cuisine.innerHTML = `Cuisine: ${data.cuisine}`;
  ingredients.innerHTML = `Ingredients: ${data.ingredients.join("<li>")}`;
  instructions.innerHTML = `Instructions:<br> ${data.instructions.join(
    "<li>"
  )}`;
  prepTime.innerHTML = `Preperation time: ${data.prepTimeMinutes}`;

  console.error("Error fetching recipe data:", error);
};

getRecipe24();

const getRecipe25 = async () => {
  let response = await fetch("https://dummyjson.com/recipes/25");
  let data = await response.json();
  let pizzaIng = document.querySelector(".calories25");
  let cookTime = document.querySelector(".cookTime25");
  let cuisine = document.querySelector(".cuisine25");
  let ingredients = document.querySelector(".ingredients25");
  let instructions = document.querySelector(".instructions25");
  let prepTime = document.querySelector(".prepTime25");

  pizzaIng.innerHTML = `Calories per serving: ${data.caloriesPerServing}`;
  cookTime.innerHTML = `Cook Time minutes: ${data.cookTimeMinutes}`;
  cuisine.innerHTML = `Cuisine: ${data.cuisine}`;
  ingredients.innerHTML = `Ingredients: ${data.ingredients.join("<li>")}`;
  instructions.innerHTML = `Instructions:<br> ${data.instructions.join(
    "<li>"
  )}`;
  prepTime.innerHTML = `Preperation time: ${data.prepTimeMinutes}`;

  console.error("Error fetching recipe data:", error);
};

getRecipe25();

const getRecipe26 = async () => {
  let response = await fetch("https://dummyjson.com/recipes/26");
  let data = await response.json();
  let pizzaIng = document.querySelector(".calories26");
  let cookTime = document.querySelector(".cookTime26");
  let cuisine = document.querySelector(".cuisine26");
  let ingredients = document.querySelector(".ingredients26");
  let instructions = document.querySelector(".instructions26");
  let prepTime = document.querySelector(".prepTime26");

  pizzaIng.innerHTML = `Calories per serving: ${data.caloriesPerServing}`;
  cookTime.innerHTML = `Cook Time minutes: ${data.cookTimeMinutes}`;
  cuisine.innerHTML = `Cuisine: ${data.cuisine}`;
  ingredients.innerHTML = `Ingredients: ${data.ingredients.join("<li>")}`;
  instructions.innerHTML = `Instructions:<br> ${data.instructions.join(
    "<li>"
  )}`;
  prepTime.innerHTML = `Preperation time: ${data.prepTimeMinutes}`;

  console.error("Error fetching recipe data:", error);
};

getRecipe26();

const getRecipe27 = async () => {
  let response = await fetch("https://dummyjson.com/recipes/27");
  let data = await response.json();
  let pizzaIng = document.querySelector(".calories27");
  let cookTime = document.querySelector(".cookTime27");
  let cuisine = document.querySelector(".cuisine27");
  let ingredients = document.querySelector(".ingredients27");
  let instructions = document.querySelector(".instructions27");
  let prepTime = document.querySelector(".prepTime27");

  pizzaIng.innerHTML = `Calories per serving: ${data.caloriesPerServing}`;
  cookTime.innerHTML = `Cook Time minutes: ${data.cookTimeMinutes}`;
  cuisine.innerHTML = `Cuisine: ${data.cuisine}`;
  ingredients.innerHTML = `Ingredients: ${data.ingredients.join("<li>")}`;
  instructions.innerHTML = `Instructions:<br> ${data.instructions.join(
    "<li>"
  )}`;
  prepTime.innerHTML = `Preperation time: ${data.prepTimeMinutes}`;

  console.error("Error fetching recipe data:", error);
};

getRecipe27();

const getRecipe28 = async () => {
  let response = await fetch("https://dummyjson.com/recipes/28");
  let data = await response.json();
  let pizzaIng = document.querySelector(".calories28");
  let cookTime = document.querySelector(".cookTime28");
  let cuisine = document.querySelector(".cuisine28");
  let ingredients = document.querySelector(".ingredients28");
  let instructions = document.querySelector(".instructions28");
  let prepTime = document.querySelector(".prepTime28");

  pizzaIng.innerHTML = `Calories per serving: ${data.caloriesPerServing}`;
  cookTime.innerHTML = `Cook Time minutes: ${data.cookTimeMinutes}`;
  cuisine.innerHTML = `Cuisine: ${data.cuisine}`;
  ingredients.innerHTML = `Ingredients: ${data.ingredients.join("<li>")}`;
  instructions.innerHTML = `Instructions:<br> ${data.instructions.join(
    "<li>"
  )}`;
  prepTime.innerHTML = `Preperation time: ${data.prepTimeMinutes}`;

  console.error("Error fetching recipe data:", error);
};

getRecipe28();

const getRecipe29 = async () => {
  let response = await fetch("https://dummyjson.com/recipes/29");
  let data = await response.json();
  let pizzaIng = document.querySelector(".calories29");
  let cookTime = document.querySelector(".cookTime29");
  let cuisine = document.querySelector(".cuisine29");
  let ingredients = document.querySelector(".ingredients29");
  let instructions = document.querySelector(".instructions29");
  let prepTime = document.querySelector(".prepTime29");

  pizzaIng.innerHTML = `Calories per serving: ${data.caloriesPerServing}`;
  cookTime.innerHTML = `Cook Time minutes: ${data.cookTimeMinutes}`;
  cuisine.innerHTML = `Cuisine: ${data.cuisine}`;
  ingredients.innerHTML = `Ingredients: ${data.ingredients.join("<li>")}`;
  instructions.innerHTML = `Instructions:<br> ${data.instructions.join(
    "<li>"
  )}`;
  prepTime.innerHTML = `Preperation time: ${data.prepTimeMinutes}`;

  console.error("Error fetching recipe data:", error);
};

getRecipe29();

const getRecipe30 = async () => {
  let response = await fetch("https://dummyjson.com/recipes/30");
  let data = await response.json();
  let pizzaIng = document.querySelector(".calories30");
  let cookTime = document.querySelector(".cookTime30");
  let cuisine = document.querySelector(".cuisine30");
  let ingredients = document.querySelector(".ingredients30");
  let instructions = document.querySelector(".instructions30");
  let prepTime = document.querySelector(".prepTime30");

  pizzaIng.innerHTML = `Calories per serving: ${data.caloriesPerServing}`;
  cookTime.innerHTML = `Cook Time minutes: ${data.cookTimeMinutes}`;
  cuisine.innerHTML = `Cuisine: ${data.cuisine}`;
  ingredients.innerHTML = `Ingredients: ${data.ingredients.join("<li>")}`;
  instructions.innerHTML = `Instructions:<br> ${data.instructions.join(
    "<li>"
  )}`;
  prepTime.innerHTML = `Preperation time: ${data.prepTimeMinutes}`;

  console.error("Error fetching recipe data:", error);
};

getRecipe30();
