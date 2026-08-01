const products = ["milk", "bread", "cheese", "juice"];

function showProducts(index = 0) {
  if (index === products.length) return; // индекс = 0 а массив равняется 3 значит проверку прошла успешна и ретерн не сработает
  //   а значит пойдет дальше
  console.log(products[index]); //выводится
  setTimeout(() => {
    // запускается setTime
    showProducts(index + 1); // в теле запускается функция котороя делает +1 а значит уже индекс 1 потом 2 потом 3
  }, 2000); // через 2 сек
}
showProducts(); //

// Задача 1: Простой обратный отсчёт (Таймер)

function countDown(number) {
  console.log(number);
  if (number === 1) {
    setTimeout(() => {
      console.log("Старт!");
    }, 1000);
    return;
  }
  setTimeout(() => {
    countDown(number - 1);
  }, 1000);
}
countDown(10);

const text = "Hello";
// мне кажется что надо строку раскидать по буквам 
function typeText(text) {
  let index = text.length; // 4 
  let a = [...text] // [h, e, l, l, o]
//   let b = text.split('')// [h, e, l, l, o]
  console.log();
  if (a.length === index) return // 4 - stop 
  setTimeout(()=>{ // 
    typeText(index +1)// 0 = h +1 1 = o i t d 
  }, 1000)
}
typeText()

// const text = "Hello";

// function typeText(text, index = 0) {
//   // 1. Условие остановки: если индекс дошел до конца строки — останавливаемся
//   if (index >= text.length) return;

//   // 2. Разбиваем строку на массив букв
//   const letters = [...text];

//   // 3. Выводим текущую букву
//   console.log(letters[index]);

//   // 4. Запускаем таймер для следующей буквы (индекс + 1)
//   setTimeout(() => {
//     typeText(text, index + 1);
//   }, 1000); // 1 секунда между буквами
// }

// // Запускаем функцию, передавая строку
// typeText(text);




// const div = document.querySelector(".box");
// const products = ["milk", "bread", "cheese", "juice"];

// function showProduct(product) {
//   return `<div>
//          <p>${product}</p>
//          </div>`;
// }

// // function a (){
// //   let b = ""
// //   for(let i = 0; i < products.length; i++){
// //     setTimeout(()=>{
// //       if(products[i]){
// //         div.innerHTML  += showProduct(products[i])
// //       }
// //     },i * 5000)

// //   }

// // }

// function a (){
//    products.forEach((name, i)=>{
//   setTimeout(()=>{
//     div.innerHTML += showProduct(name)
//   }, i * 1000)

//    })
// }

//   a()

// Она должна вывести товары по одному, с интервалом примерно 1 секунда:

// let arrBasket = [
//   { name: "milk", price: 50, count: 2 },
//   { name: "bread", price: 30, count: 3 },
//   { name: "cheese", price: 100, count: 1 }
// ];

// function updateBasket(el){
//    return `<div>
//            <span>${el.name} — ${el.count} шт.</span>

//    </div>`
// }

// function showBasket(){
//     arrBasket.forEach((item, i)=>{
//         setTimeout(()=>{
//                if(item){
//                 div2.innerHTML +=   updateBasket(item)
//                }
//         }, i * 2000)
//     })

// }
// showBasket()


let a = 1000;
let b = 1300;
let c = 2000;

// if(a > b && a > c){
//   console.log(a)
// }else if(b > a &&  b > c){
//   console.log(b)
// }else{
//   console.log(c)
// }

// a > b && a > c
//   ?  console.log(a)
//   : b > a &&  b > c
//     ?  console.log(b)
//     :  console.log(с)

// if(a > b){
//   console.log(a)
// }else{
//   console.log(b)
// }

// a > b ? console.log(a) : console.log(b)

const menu2 = [
  {
    id: 1,
    img: "i/im1.jpg",
    name: "Овсяная каша с фруктами",
    category: "Каша",
    price: 90,
    calories: 250,
    isAvailable: false,
  },
  {
    id: 2,
    name: "Яичница с овощами",
    img: "i/im2.jpg",
    category: "Завтрак",
    price: 140,
    ingredients: ["яйца", "морковь", "горошек", "помидоры"],
    isAvailable: false,
  },
  {
    id: 3,
    name: "Лаваш",
    img: "i/im3.jpg",
    category: "Хлеб",
    price: 30,
    calories: 120,
    isAvailable: false,
  },
  {
    id: 4,
    name: "Тыквенный суп-пюре с зеленью",
    img: "i/im4.jpg",
    category: "Супы",
    price: 240,
    calories: 160,
    isAvailable: false,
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

// const o = {
//   12 : {
//     name: "Картофель на мангале с луком и зеленью",
//     img: "i/im12.jpg",
//     price: 180,
//   }
// }
// const key = 'asdsadsada'

const obj = {};
// obj[key] = "10"
// obj.neme = "Alex"
// obj['dskjfhalkdsjfjlksafdjlkdsa'] = 'aa'

for (let i = 0; i < menu2.length; i++) {
  const el = menu2[i];
    
  obj[el.id] = {
    name: el.name,
    img: el.img,
    price: el.price,
  };

  if(el.isAvailable) {
      obj[el.id].calories = el.calories
  }
  if(el.ingredients){
      obj[el.id].ingredients = el.ingredients
  }
}

console.log(obj);
