"use strict";

// let user = new Object(); //синтаксис конструктор объекта

// let user = {} // синтаксис литерал объекта

// Литералы и свойства

// let user = {
//   name: "John",
//   age: "31",
// };

// // console.log(user);

// // Получаем свойства объекта

// console.log(user.name);
// console.log(user.age);

// // Добавление любого свойства

// user.isAdmin = "true";
// console.log(user);

// // Оператор delete удаляет свойство из объекта

// delete user.isAdmin;
// console.log(user);

// Имя свойства может состоять из нескольких слов

// let user = {
//   name: "Dinos",
//   age: "22",
//   "likes JS": "true",
// };

// Объект, объявленный через const может быть измене
// защита от имзенения только переменной user, но не содержимого

// const user = {
//   name: "john",
// };

// user.name = "Dinos";

// console.log(user);

// Присвоение свойства, состоящего из нескольких слов

// let user = {};

// user["likes js"] = true;
// console.log(user); //присваивание значения свойству

// console.log(user["likes js"]); // получение значения свойства

// delete user["likes js"];

// console.log(user);

// let key = "likes js";
// user[key] = true;

// let user = {
//   name: "Dinos",
//   age: 22,
// };

// let key = prompt("Что вы хотите узнать о пользователе?");

// alert(user[key]);

// Вычисляемые свойства

// Мы можем использовать квадратные скобки в литеральной нотации для создания вычисляемого свойства.

// let user = {
//   name: "Dinos",
//   age: 22,
// };

// console.log(user);

// let car = prompt("Какую марку машины вы хотите приобрести");
// let num = +prompt("Сколько машин?");
// let user = {
//   [car]: [num],
// };

// alert(user);
// console.log(user);

// let fruit = 'apple';
// let bag = {
//   [fruit + 'Computers']: 5 // bag.appleComputers = 5
// };

// function makeUser(name, age) {
//   return {
//     name: name,
//     age: age,
//   };
// }

// let user = makeUser("John", 30);

// alert(user.name + user.age);

// названия свойств name и age совпадают с названиями переменных

// поэтому можно записать так

// function makeUser(name, age) {
//   return {
//     name,
//     age,
//   };
// }

// let user = makeUser("John", 30);
// alert(user.name);

// !!!! Для объектов ограничений зарезервированных слов нет

// let obj = {};
// obj.__proto__ = 5;
// console.log(obj.__proto__);

// Проверка существования свойства, оператор «in»
// В отличие от многих других языков, особенность JavaScript-объектов
// в том, что можно получить доступ к любому свойству.
// Даже если свойства не существует – ошибки не будет!

// При обращении к свойству, которого нет,
// возвращается undefined.
// Это позволяет просто проверить существование свойства:

// let user = {};
// alert(user.noSuchProperty === undefined);

// Оператор in в объекте существует для проверки наличия свойства
// в объекте

// Синтаксис "key" in object

// let user = {
//   name: "Ivan",
//   age: 31,
// };

// alert("age" in user);
// alert("pick" in user);

// let user = {
//   age: 30,
// };

// let key = "age";

// alert(key in user);

// Цикл for in для перебора всех свойств объекта

// let user = {
//   name: "John",
//   age: 30,
//   isAdmin: true,
// };

// for (let key in user) {
//   alert(user[key]);
// }

// --------------------- ЗАДАНИЯ -------------------

// 1 Задание
// let user = {};
// user.name = "John";
// user.surname = "Smith";
// user.name = "Pete";
// delete user.name;

// 2 Задание

// let schedule = {};

// function isEmpty(obj) {
//   for (let key in obj) {
//     return false;
//   }

//   return true;
// }

// console.log(isEmpty(schedule));

// 3 Задание

// Да можно, не изменяется лишь сама переменная, но не ее содержимое.
// Поэтому работать данный код будет

// 4 Задание

// let salaries = {
//   John: 100,
//   Ann: 160,
//   Pete: 130,
// };

// function salary(obj) {
//   let sum = 0;
//   for (let key in obj) {
//     sum += obj[key];
//   }

//   return sum;
// }

// console.log(`Сумма значений свойства равна:`, salary(salaries));

// 5 Задание

// let menu = {
//   width: 200,
//   height: 300,
//   title: "My menu",
// };

// function multiplyNumeric(obj) {
//   for (let key in obj) {
//     if (typeof obj[key] === "number") {
//       obj[key] *= 2;
//     }
//   }
// }
// multiplyNumeric(menu);
// console.log(menu);
