const conteinerBody = document.querySelector(".box-cart");
const basketG = document.querySelector(".basket-g");
const cartMenu = document.querySelector(".cart-menu");
const findMenu = document.querySelector("#find");
const findButton = document.querySelector(".btn-find");
const sortButton = document.querySelector(".sort-price");
const basket = document.querySelector(".basket");
const basketButton = document.querySelector(".basket");
const list = document.querySelector(".list");
const minPrice = document.querySelector(".min-price");
const maxPrice = document.querySelector(".max-price");
const averageValue = document.querySelector(".average-value");
const priceSpan = document.querySelector(".price"); //rf

// todo list
const todoList = document.querySelector(".todo-list-task");
const todoListButton = document.querySelector(".todo-list-b");
const todolistInput = document.querySelector("#todo-list-id");
const addTask = document.querySelector(".addTask");
const taskListDisplay = document.querySelector(".task");

const arrTask = [];
let sortbtn = true;
const menu = [
  {
    id: 1,
    img: "i/im1.jpg",
    name: "Овсяная каша с фруктами",
    category: "Каша",
    price: 90,
    calories: 250,
    isAvailable: true,
  },
  {
    id: 2,
    name: "Яичница с овощами",
    img: "i/im2.jpg",
    category: "Завтрак",
    price: 140,
    ingredients: ["яйца", "морковь", "горошек", "помидоры"],
    isAvailable: true,
  },
  {
    id: 3,
    name: "Лаваш",
    img: "i/im3.jpg",
    category: "Хлеб",
    price: 30,
    calories: 120,
    isAvailable: true,
  },
  {
    id: 4,
    name: "Тыквенный суп-пюре с зеленью",
    img: "i/im4.jpg",
    category: "Супы",
    price: 240,
    calories: 160,
    isAvailable: true,
  },
  {
    id: 5,
    name: "Сырники с изюмом и сметаной",
    img: "i/im5.jpg",
    category: "Завтраки",
    price: 320,
    calories: 410,
    isAvailable: true,
  },
  {
    id: 6,
    name: "Крем-суп из шпината с гренками",
    img: "i/im6.jpg",
    category: "Супы",
    price: 280,
    calories: 210,
    isAvailable: true,
  },
  {
    id: 7,
    name: "Суп Пити из баранины с нутом",
    img: "i/im7.jpg",
    category: "Супы",
    price: 390,
    calories: 480,
    isAvailable: true,
  },
  {
    id: 8,
    name: "Борщ украинский",
    img: "i/im8.jpg",
    category: "Суп",
    price: 150,
    ingredients: ["свекла", "картофель", "капуста", "мясо"],
    isAvailable: true,
  },
  {
    id: 9,
    name: "Азербайджанский суп Кюфта-бозбаш",
    img: "i/im9.jpg",
    category: "Супы",
    price: 420,
    calories: 540,
    isAvailable: true,
  },
  {
    id: 10,
    name: "Шурпа с голяшкой ягненка",
    img: "i/im10.jpg",
    category: "Супы",
    price: 490,
    calories: 510,
    isAvailable: true,
  },
  {
    id: 11,
    name: "Картофель фри с соусом",
    img: "i/im11.jpg",
    category: "Закуски",
    price: 150,
    calories: 320,
    isAvailable: true,
  },
  {
    id: 12,
    name: "Картофель на мангале с луком и зеленью",
    img: "i/im12.jpg",
    category: "Гарниры",
    price: 180,
    calories: 240,
    isAvailable: true,
  },
];
let arrBasket = [];

//! logical

function renderCart(cart) {
  return `<div class="cart">
         <img src="${cart.img}" alt="${cart.name}">
         <div class="cartTitle">
          <h2> ${cart.name}</h2>
          <div class="cartFooter">
          <p>Категория: ${cart.category}</p>
         <p> цена: ${cart.price} грн. </p> </div></div>
         <div class="footer-cart-btn">
          <button class ="add-basket" data-id="${cart.id}">add</button>
          </div>
          
        
    </div>`;
}

function createCart(arr) {
  let cartValue = "";
  arr.forEach((element) => {
    cartValue += renderCart(element);
  });
  cartMenu.innerHTML = cartValue;
}

function findDishes() {
  const value = findMenu.value.toLowerCase();
  const arr = menu.filter((item) => item.name.toLowerCase().includes(value));
  createCart(arr);
  findMenu.value = "";
}
function sortPrice() {
  if (sortbtn) {
    const sorteMenu = [...menu].sort((a, b) => a.price - b.price);
    createCart(sorteMenu);
    sortButton.innerHTML = "price ↑";
  } else {
    const sorteMenu = [...menu].sort((a, b) => b.price - a.price);
    createCart(sorteMenu);
    sortButton.innerHTML = "price ↓";
  }
  sortbtn = !sortbtn;
}

function minProducsMax() {
  const min = minPrice.value ? +minPrice.value : 0;
  const max = maxPrice.value ? +maxPrice.value : Infinity;
  console.log(min, max);
  const newMenu = menu.filter((item) => item.price >= min && item.price <= max);
  console.log(newMenu);
  createCart(newMenu);
}

// basket
function basketRender(product) {
  return `
        <li id="${product.id}">
        <span>${product.name} - ${product.price} грн  </span>     
        <button class ="plus3">+3</button>
        <button class ="plus">+</button>
        <span>(${product.count})</span>
        <button class ="minus">-</button>
        <button class ="minus3">-3</button>
         <input class="productActive" ${product.isSelected ? "checked" : ""} type="checkbox"  data-id="${product.id}" >
        <button class ="deleteProd">X</button>
        </li>
     
  `;
}

function deleteProducts(index) {
  if (index !== -1) {
    arrBasket[index].count = 0;
    arrBasket.splice(index, 1);
  }
  saveProducts(); //!------------------------
}

function basketTotal() {
  return arrBasket.reduce((acc, elem) => {
    if (elem.isSelected === true) {
      acc = acc + elem.price * elem.count;
    }

    return acc;
  }, 0);
}

function handleCheckbox(e) {
  if (e.target.type !== "checkbox") return;

  const id = +e.target.dataset.id;

  const product = arrBasket.find((i) => i.id === id);
  if (product) {
    product.selected = e.target.checked;
  }

  console.log(arrBasket);
  saveProducts(); // local
  createBasket(arrBasket);
}

function createBasket(arr) {
  let basket = "";
  basket += `<button class="close-btn">close</button>`;
  arr.forEach((item) => {
    basket += basketRender(item);
  });

  // basket += `<h3>Сумма: ${ basketTotal()} грн</h3>`;
  basket += `<button class="clear-basket">clear</button>`;
  //  priceSpan.innerHTML = arr
  list.innerHTML = basket;
  updateCountBasket();
}

function openBasket() {
  basketG.classList.toggle("active");
  createBasket(arrBasket);
}

function closee(e) {
  if (e.target.classList.contains("close-btn")) {
    basketG.classList.remove("active");
  }
}

basket.addEventListener("click", openBasket);
basketG.addEventListener("click", closee);
//!    dddd

function clearBasket(e) {
  const length = arrBasket.length;
  if (e.target.classList.contains("clear-basket")) {
    arrBasket.forEach((item) => (item.count = 0));

    arrBasket.splice(0, length);
  }
  saveProducts(); //!------------------------
  createBasket(arrBasket);
}

function addToBasket(even) {
  if (even.target.classList.contains("add-basket")) {
    const id = Number(even.target.dataset.id);
    const product = menu.find((item) => item.id === id);
    if (product.count) {
      product.count += 1;
    } else {
      product.count = 1;
      product.isSelected = false;
      arrBasket.push(product);
    }
    saveProducts();
    createBasket(arrBasket);
  }
}

let is = false;
const changeIS = () => {
  if (is === true) {
    is = false;
  } else {
    is = true;
  }
};
const changeIS2 = () => {
  is = is === false ? true : false;
};
const changeIS3 = () => {
  is = !is;
};

function checkboxEl(e, product) {
  //! TODO
  const input = e.target;
  if (product.isSelected === false) {
    product.isSelected = true;
  } else {
    product.isSelected = false;
  }
  basketTotal();
  const total = basketTotal();
  priceSpan.innerHTML = total;
}

function updateCountBasket() {
  basketButton.innerHTML = `🛒 (${arrBasket.length})`;
}
function addEventForList(e) {
  const li = e.target.closest("li");

  if (!li) return;

  const type = e.target.className;
  const id = +li.id; //
  const index = arrBasket.findIndex((item) => item.id === id); //
  const product = arrBasket[index]; //

  switch (type) {
    case "deleteProd":
      deleteProducts(index);
      break;
    case "plus":
      product.count++;
      break;
    case "minus":
      product.count--;
      if (product.count === 0) {
        deleteProducts(index);
      }
      break;
    case "plus3":
      product.count = product.count + 3;
      break;
    case "minus3":
      product.count = product.count - 3;
      if (product.count <= 0) {
        deleteProducts(index);
      }
      break;
    case "productActive":
      return checkboxEl(e, product);
  }

  createBasket(arrBasket); //! TODO
}

//todo list
function openList() {
  todoList.classList.toggle("task-active");
}

function addArrTask() {
  let task = todolistInput.value;
  if (task !== "") {
    arrTask.push({
      id: Date.now(),
      task: task,
      completed: false,
    });
    createTask();
    todolistInput.value = "";
  }
}

function displayList(element) {
  return `<div class="box-task" >
    <p class = "text">${element.task}
   
   <input type="checkbox" data-id=${element.id} ${element.completed ? "checked" : ""}></input>

     <button class="remove" data-id=${element.id}>x</button>
   </p>
   </div>`;
}

function checkList(e) {
  if (e.target.type !== "checkbox") return;

  const id = +e.target.dataset.id;

  const task = arrTask.find((task) => task.id === id);

  if (task) {
    task.completed = e.target.checked;
  }

  console.log(arrTask);
}

function createTask() {
  let html = "";
  arrTask.forEach((task) => {
    html += displayList(task);
  });
  taskListDisplay.innerHTML = html;
}

function deleteTask(e) {
  if (!e.target.classList.contains("remove")) return;

  let id = +e.target.dataset.id;

  const indexCart = arrTask.findIndex((index) => index.id === id);

  if (indexCart !== -1) {
    arrTask.splice(indexCart, 1);

    createTask(arrTask);
  }
}

findButton.addEventListener("keydown", (even) => {
  if (even.key === "Enter") {
    findDishes();
  }
});
averageValue.addEventListener("click", minProducsMax);
//basket
// cartMenu.addEventListener("click", addToBasket);
cartMenu.addEventListener("click", (even) => {
  const button = even.target;
  
  if (!button.classList.contains("add-basket")) return;
  
  button.classList.toggle("activeBtn");
  
  if (button.classList.contains("activeBtn")) {
    button.textContent = " В корзине";
  } else {
    button.textContent = "Добавить";
  }
  
  addToBasket(even);
});

function saveProducts() {
  const data = JSON.stringify(arrBasket);
  
  localStorage.setItem("product", data);
}

function getProduct() {
  const data = localStorage.getItem("product");
  
  if (data !== null) {
    const bacc = JSON.parse(data);
    arrBasket = bacc;
    console.log(bacc);
  }
}


basketButton.addEventListener("click", openBasket);

//!
list.addEventListener("click", addEventForList);
//! starts
getProduct(); //! -------------------------------------------------------------
createCart(menu);
console.log(arrTask);
todoListButton.addEventListener("click", openList);
addTask.addEventListener("click", addArrTask);
taskListDisplay.addEventListener("change", checkList);
taskListDisplay.addEventListener("click", deleteTask);
findButton.addEventListener("click", findDishes);
sortButton.addEventListener("click", sortPrice);