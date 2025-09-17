// very basic code to load recipes and show them
const recipeContainer = document.getElementById("recipes");

// fetch recipes from DummyJSON
fetch("https://dummyjson.com/recipes?limit=12&skip=0")
  .then(function(response) {
    return response.json();
  })
  .then(function(data) {
    // the recipes are inside data.recipes
    const recipes = data.recipes;

    recipes.forEach(function(recipe) {
      // create a card div
      const card = document.createElement("div");
      card.className = "card";

      // image
      const img = document.createElement("img");
      img.src = recipe.image;
      img.alt = recipe.name;

      // title
      const title = document.createElement("h3");
      title.textContent = recipe.name;

      // extra info
      const info = document.createElement("p");
      info.textContent = "Cuisine: " + recipe.cuisine + 
                         " | Prep: " + recipe.prepTimeMinutes + " min";

      // add elements to card
      card.appendChild(img);
      card.appendChild(title);
      card.appendChild(info);

      // add card to container
      recipeContainer.appendChild(card);
    });
  })
  .catch(function(error) {
    console.log("Error fetching recipes:", error);
    recipeContainer.innerHTML = "<p>Failed to load recipes.</p>";
  });
