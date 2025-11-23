const buttonMenu = document.getElementById("buttonMenu");
const nav = document.getElementById("navPart");
const rowData = document.getElementById("rowData");
const containerDetails = document.getElementById("containerDetails");
const loading = document.getElementById("loading");
const inputName = document.getElementById("inputName");
const inputEmail = document.getElementById("inputEmail");
const inputPhone = document.getElementById("inputPhone");
const inputAge = document.getElementById("inputAge");
const inputPass = document.getElementById("inputPass");
const inputRepass = document.getElementById("inputRepass");
let regex = {
  inputEmail: /^\w{1,20}@(yahoo|gmail|hotmail)\.(com|net)$/i,
  inputName: /^[a-zA-Z]{3,20}$/,
  inputPass: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,
  inputAge: /^[1-9][0-9]?$/,
  inputPhone: /^(002){0,1}01[0125][0-9]{8}$/,
};
function showLoading() {
  loading.classList.replace("d-none", "d-flex");
}
function hideLoading() {
  loading.classList.replace("d-flex", "d-none");
}
function showRowData() {
  rowData.classList.replace("d-none", "d-flex");
  containerDetails.classList.replace("d-block", "d-none");
}
function showDetailsView() {
  rowData.classList.replace("d-flex", "d-none");
  containerDetails.classList.replace("d-none", "d-block");
}
// open nav
buttonMenu.addEventListener("click", () => {
  document
    .getElementById("nav-body")
    .classList.replace("opacity-0", "opacity-1");
  document.getElementById("navItems").classList.add("navItems2");
  document.getElementById("ulList").classList.add("showList");
  nav.classList.add("navOpen");
  document.getElementById("open").classList.replace("d-block", "d-none");
  document.getElementById("close").classList.replace("d-none", "d-block");
});
// close nav
document.getElementById("close").addEventListener("click", (e) => {
  e.stopPropagation();
  document
    .getElementById("nav-body")
    .classList.replace("opacity-1", "opacity-0");
  document.getElementById("navItems").classList.remove("navItems2");
  document.getElementById("ulList").classList.remove("showList");
  nav.classList.remove("navOpen");
  document.getElementById("close").classList.replace("d-block", "d-none");
  document.getElementById("open").classList.replace("d-none", "d-block");
});
// click outside
document.addEventListener("click", (e) => {
  if (!nav.contains(e.target) && !buttonMenu.contains(e.target)) {
    nav.classList.remove("navOpen");
    document
      .getElementById("nav-body")
      .classList.replace("opacity-1", "opacity-0");
    document.getElementById("navItems").classList.remove("navItems2");
    document.getElementById("open").classList.replace("d-none", "d-block");
    document.getElementById("close").classList.replace("d-block", "d-none");
  }
});
// click on links
["search", "categories", "area", "ingrdients", "contact"].forEach((id) => {
  const links = document.getElementById(id);
  if (links) {
    links.addEventListener("click", function () {
      nav.classList.remove("navOpen");
      document
        .getElementById("nav-body")
        .classList.replace("opacity-1", "opacity-0");
      document.getElementById("navItems").classList.remove("navItems2");
      document.getElementById("open").classList.replace("d-none", "d-block");
      document.getElementById("close").classList.replace("d-block", "d-none");
    });
  }
});
// all meals
async function getAllMeals() {
  try {
    showLoading();
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=`
    );
    const data = await res.json();
    const meals = data.meals;
    let cartona = "";
    meals.forEach((meal) => {
      cartona += `
        <div class="col-md-3 g-4">
          <div class="outerImage meals position-relative rounded-2 border border-0" data-id="${meal.idMeal}">
            <img src="${meal.strMealThumb}" class="w-100 rounded-2" alt="">
            <div class="innerImage border-0 border rounded-2 d-flex align-items-center">
              <span class="fs-3 fw-semibold ps-2">${meal.strMeal}</span>
            </div>
          </div>
        </div>`;
    });
    rowData.innerHTML = cartona;
    showRowData();
  } catch (err) {
    console.log(err);
  } finally {
    hideLoading();
  }
}
getAllMeals();
// meal details
async function getDetails(id) {
  try {
    showLoading();
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
    );
    const data = await res.json();
    const meal = data.meals[0];
    const ingredientsList = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        ingredientsList.push(`${measure} ${ingredient}`);
      }
    }
    const ingredientsHtml = ingredientsList
      .map((item) => `<button class="btn btn-info">${item}</button>`)
      .join(" ");
    let cartona = `
      <div class="col-md-4">
        <img src="${meal.strMealThumb}" class="img-fluid rounded-start w-100 " alt="meal"/>
        <h2>${meal.strMeal}</h2>
      </div>
      <div class="col-md-8">
        <div class="card-body">
          <h2>Instructions</h2>
          <p>${meal.strInstructions}</p>
          <h3>Area: ${meal.strArea}</h3>
          <h3>Category: ${meal.strCategory}</h3>
          <h3>Recipes:</h3>
          <div class="d-flex flex-wrap gap-2">${ingredientsHtml}</div>
          <h3 class="mt-3">Tags:</h3>
          <div class="d-flex gap-2">
            <a href="${meal.strSource}" target="_blank"><button class="btn btn-success">Source</button></a>
            <a href="${meal.strYoutube}" target="_blank"><button class="btn btn-danger">Youtube</button></a>
          </div>
        </div>
      </div>
    `;
    document.getElementById("rowDetails").innerHTML = cartona;
    showDetailsView();
  } catch (err) {
    console.log(err);
  } finally {
    hideLoading();
  }
}
// categories
async function getAllCategories() {
  try {
    showLoading();
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/categories.php`
    );
    const data = await res.json();
    const categories = data.categories;
    let cartona = "";
    categories.forEach((cat) => {
      cartona += `
        <div class="col-md-3 g-3">
          <div class="outerImage categories position-relative rounded-2 border border-0" data-category="${
            cat.strCategory
          }">
            <img src="${cat.strCategoryThumb}" class="w-100 rounded-2" alt="">
            <div class="innerImage border-0 border rounded-2 d-flex flex-column text-center">
              <span class="fs-3 fw-semibold ps-2">${cat.strCategory}</span>
              <p class="small">${cat.strCategoryDescription.slice(
                0,
                100
              )}...</p>
            </div>
          </div>
        </div>`;
    });
    rowData.innerHTML = cartona;
    showRowData();
  } catch (err) {
    console.log(err);
  } finally {
    hideLoading();
  }
}
// ingredients
async function getAllIngredients() {
  try {
    showLoading();
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/list.php?i=list`
    );
    const data = await res.json();
    const ingredients = data.meals.slice(0, 20);
    let cartona = "";
    ingredients.forEach((ing) => {
      const desc = ing.strDescription
        ? ing.strDescription.slice(0, 100) + "..."
        : "No description available.";
      cartona += `
        <div class="col-md-3 g-3">
          <div class="p-3 text-center ingredients" data-ingredient="${ing.strIngredient}">
            <i class="fa-solid fa-drumstick-bite fs-1 mb-2" style="color: #fff;"></i>
            <h2 class="fs-4 text-white">${ing.strIngredient}</h2>
            <p class="text-white">${desc}</p>
          </div>
        </div>`;
    });
    rowData.innerHTML = cartona;
    showRowData();
  } catch (err) {
    console.log(err);
  } finally {
    hideLoading();
  }
}
// areas
async function getAllArea() {
  try {
    showLoading();
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/list.php?a=list`
    );
    const data = await res.json();
    const areas = data.meals;
    let cartona = "";
    areas.forEach((area) => {
      cartona += `
        <div class="col-md-3 g-3">
          <div class="p-3 text-center areas" data-area="${area.strArea}">
            <i class="fa-solid fa-house-laptop fs-1" style="color: #fff;"></i>
            <h2 class="fs-2 text-white">${area.strArea}</h2>
          </div>
        </div>`;
    });
    rowData.innerHTML = cartona;
    showRowData();
  } catch (err) {
    console.log(err);
  } finally {
    hideLoading();
  }
}
document.getElementById("categories").addEventListener("click", function () {
  document.getElementById("inputsearch").classList.replace("d-flex", "d-none");
  getAllCategories();
});
document.getElementById("ingrdients").addEventListener("click", function () {
  document.getElementById("inputsearch").classList.replace("d-flex", "d-none");
  getAllIngredients();
});
document.getElementById("area").addEventListener("click", function () {
  document.getElementById("inputsearch").classList.replace("d-flex", "d-none");
  getAllArea();
});
rowData.addEventListener("click", async function (e) {
  const mealEl = e.target.closest(".meals");
  const categoryEl = e.target.closest(".categories");
  const ingredientEl = e.target.closest(".ingredients");
  const areaEl = e.target.closest(".areas");
  if (mealEl) {
    const id = mealEl.dataset.id;
    getDetails(id);
    return;
  }
  if (categoryEl) {
    const category = categoryEl.dataset.category;
    try {
      showLoading();
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
      );
      const data = await res.json();
      const meals = data.meals;
      let cartona = "";
      meals.forEach((meal) => {
        cartona += `
          <div class="col-md-3 g-4">
            <div class="outerImage meals position-relative rounded-2 border border-0" data-id="${meal.idMeal}">
              <img src="${meal.strMealThumb}" class="w-100 rounded-2" alt="">
              <div class="innerImage border-0 border rounded-2 d-flex align-items-center">
                <span class="fs-3 fw-semibold ps-2">${meal.strMeal}</span>
              </div>
            </div>
          </div>`;
      });
      rowData.innerHTML = cartona;
      showRowData();
    } catch (err) {
      console.log(err);
    } finally {
      hideLoading();
    }
    return;
  }
  if (ingredientEl) {
    const ingredient = ingredientEl.dataset.ingredient;
    try {
      showLoading();
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
      );
      const data = await res.json();
      const meals = data.meals;
      let cartona = "";
      meals.forEach((meal) => {
        cartona += `
          <div class="col-md-3 g-4">
            <div class="outerImage meals position-relative rounded-2 border border-0" data-id="${meal.idMeal}">
              <img src="${meal.strMealThumb}" class="w-100 rounded-2" alt="">
              <div class="innerImage border-0 border rounded-2 d-flex align-items-center">
                <span class="fs-3 fw-semibold ps-2">${meal.strMeal}</span>
              </div>
            </div>
          </div>`;
      });
      rowData.innerHTML = cartona;
      showRowData();
    } catch (err) {
      console.log(err);
    } finally {
      hideLoading();
    }
    return;
  }
  if (areaEl) {
    const area = areaEl.dataset.area;
    try {
      showLoading();
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`
      );
      const data = await res.json();
      const meals = data.meals;
      let cartona = "";
      meals.forEach((meal) => {
        cartona += `
          <div class="col-md-3 g-4">
            <div class="outerImage meals position-relative rounded-2 border border-0" data-id="${meal.idMeal}">
              <img src="${meal.strMealThumb}" class="w-100 rounded-2" alt="">
              <div class="innerImage border-0 border rounded-2 d-flex align-items-center">
                <span class="fs-3 fw-semibold ps-2">${meal.strMeal}</span>
              </div>
            </div>
          </div>`;
      });
      rowData.innerHTML = cartona;
      showRowData();
    } catch (err) {
      console.log(err);
    } finally {
      hideLoading();
    }
    return;
  }
});
// search
const inputByName = document.getElementById("inputByName");
const inputByChar = document.getElementById("inputByChar");
document.getElementById("search").addEventListener("click", function () {
  rowData.classList.replace("d-flex", "d-none");
  document.getElementById("inputsearch").classList.replace("d-none", "d-flex");
  document
    .getElementById("contactSection")
    .classList.replace("d-flex", "d-none");

  searchPage();
});
function searchPage() {
  inputByName.addEventListener("input", function () {
    let value = inputByName.value.trim();
    searchByName(value);
  });
  inputByChar.addEventListener("input", function () {
    let letter = inputByChar.value.trim().charAt(0) || "";
    searchByChar(letter);
  });
}
async function searchByName(name) {
  try {
    let res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`
    );
    let data = await res.json();
    displaySearchMeals(data.meals);
  } catch (err) {
    console.log(err);
  }
}
async function searchByChar(letter) {
  try {
    let res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`
    );
    let data = await res.json();
    displaySearchMeals(data.meals);
  } catch (err) {
    console.log(err);
  }
}
function displaySearchMeals(meals) {
  rowData.classList.replace("d-none", "d-flex");
  let cartona = "";
  for (let i = 0; i < meals.length; i++) {
    cartona += `
    <div class="col-md-3 g-4">
      <div class="outerImage meals position-relative rounded-2 border border-0" data-id="${meals[i].idMeal}">
        <img src="${meals[i].strMealThumb}" class="w-100 rounded-2" alt="">
        <div class="innerImage border-0 border rounded-2 d-flex align-items-center">
          <span class="fs-3 fw-semibold ps-2">${meals[i].strMeal}</span>
        </div>
      </div>
    </div>`;
  }
  rowData.innerHTML = cartona;
}
// contact
document.getElementById("contact").addEventListener("click", function () {
  rowData.classList.replace("d-flex", "d-none");
  document
    .getElementById("containerDetails")
    .classList.replace("d-block", "d-none");
  document.getElementById("inputsearch").classList.replace("d-flex", "d-none");

  document
    .getElementById("contactSection")
    .classList.replace("d-none", "d-flex");
});
// validation
btnn = document.getElementById("btnn");
function checkvalidation(valueinput) {
  if (valueinput.id === "inputRepass") {
    let pass = document.getElementById("inputPass").value;
    if (valueinput.value === pass && pass !== "") {
      valueinput.nextElementSibling.classList.add("d-none");
      return true;
    } else {
      valueinput.nextElementSibling.classList.remove("d-none");
      return false;
    }
  }
  if (regex[valueinput.id].test(valueinput.value)) {
    valueinput.nextElementSibling.classList.add("d-none");
    return true;
  } else {
    valueinput.nextElementSibling.classList.remove("d-none");
    return false;
  }
}
function runCheck() {
  if (
    checkvalidation(inputName) &&
    checkvalidation(inputEmail) &&
    checkvalidation(inputPhone) &&
    checkvalidation(inputAge) &&
    checkvalidation(inputPass) &&
    checkvalidation(inputRepass)
  ) {
    btnn.removeAttribute("disabled");
  } else {
    btnn.setAttribute("disabled", true);
    btnn.classList.remove("bg-danger", "text-white", "shadoww");
  }
}
inputName.addEventListener("input", runCheck);
inputEmail.addEventListener("input", runCheck);
inputPhone.addEventListener("input", runCheck);
inputAge.addEventListener("input", runCheck);
inputPass.addEventListener("input", runCheck);
inputRepass.addEventListener("input", runCheck);
btnn.addEventListener("click", function () {
  btnn.classList.add("bg-danger", "text-white", "shadoww");
});
