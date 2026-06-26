"use strict";
// Задания по массивам

// function sumInput() {
//   let arr = [];
//   let num;

//   let sum = 0;

//   do {
//     num = prompt("Введите число: ");

//     if (isNaN(num) || num === null || num === "") {
//       break;
//     } else {
//       arr.push(Number(num));
//     }
//   } while (Number(num));

//   for (let num of arr) {
//     sum += num;
//   }

//   console.log(arr);
//   console.log("Сумма элементов массива: ", sum);
//   return arr;
// }

// sumInput();

// let arr = ["привет", "пока", "как дела"];

// push - добавление в конец
// pop - удаляет элемент из конца
// shift - удаляет элемент из начала и возвращает его
// unshift - добавляет в начало

// delete arr[0];
// console.log(arr);

// delete arr.at(-1);
// console.log(arr);

// Это свойство плохо работает с массивами, потому что мы удаляем, но
// length свойство показыавет, что они еще имеются

// Поэтому надо применять метод splice

// arr.splice(0, 1); // привет
// console.log(arr);

// arr.splice(0, 2, "Здарова", "Корова");
// console.log(arr);

// splice - возвращает массив из удаленных элементов

// let arr = ["привет", "пока", "как дела"];

// arr.splice(2, 0, "сложный", "язык");
// console.log(arr);

// let removed = arr.splice(0, 1);

// console.log(removed);

// также splice может вставлять элементы без удаления, для этого достаточно
// установить deleteCount в 0:

// let arr = [1, 2, 3];

// arr.splice(-1, 0, 25, 23);
// console.log(arr);

// arr.splice(3, 0, "ПРивет");
// console.log(arr);

// arr.slice возвращает новый массив, который копирует все элементы с индекса
// start до end. Такой же как строковый str.slice, только вовзрващает подмассив

// let arr = [1, 2];
// let newArr = arr.concat([3, 4], 5, 6);
// console.log(newArr);

// let copy = arr.slice(0, 3);
// console.log(copy);

// Метод concat создает новый массив, в который копирует данные
// из других массивов и дополнительные значения

// let arr = [1, 2];
// let arrayLike = {
//   0: "Что то",
//   length: 1,
// };

// console.log(arr.concat(arrayLike));

// Если массивоподобгный объект имеет свойство Symbol.isConcatSpreadable,
// то он обрабатывается как массив, при помощи concat: в него добав его эл-ты

// let arr = [1, 2];
// let arrayLike = {
//   0: "Что-то",
//   length: 1,
//   [Symbol.isConcatSpreadable]: true,
// };

// console.log(arr.concat(arrayLike));

// forEach - метод forEach позволяет запускать функцию для каждого элемента
// массива

// let arr = ["Один", "Два", "Три"];
// let index = arr.indexOf("Три", 0);
// console.log(index);
// includes - тоже самое, только возвращает Boolean
// lastindexOf - как indexOf только спрва налево
// Метод includes правильно обрабатывает NaN
// Незначительная, но заслуживающая внимания особенность
// includes – он правильно обрабатывает NaN, в отличие от indexOf:

// const arr = [NaN];
// alert( arr.indexOf(NaN) ); // -1 (неверно, должен быть 0)
// alert( arr.includes(NaN) );// true (верно)
// indexOf(item, from) - ищет item начиная с индекса from и возвращает
// номер индекса, в противном случае - -1
// arr.forEach((item, index, array) => {
//   alert(`У ${item} индекс ${index} в [${array}]`);
// });

// arr.forEach(alert);

// У нас есть массив объектов, в нем нужно найти объект по определенному
// условию
// Здесь пригодится метод find

// let arr = [
//   { id: 1, name: "Dinos" },
//   { id: 2, name: "John" },
//   { id: 3, name: "Michael" },
// ];

// let user = arr.find((item) => item.id == 2);
// let user = arr.findIndex((index) => index.id == 3);
// lastindex - справа налево
// console.log(user);
// метод filter - как find , только возвращает все true , а  не как find
// который возвраает true при первой находке

// let users = [
//   { id: 1, name: "Dinos" },
//   { id: 2, name: "John" },
//   { id: 3, name: "Michael" },
// ];

// let someUsers = users.filter((item) => item.id < 3);
// console.log(someUsers);

// map - метод, который вызывает функцию для всех элементов массива
// и возвращает массив рещзультата выполнения этой функции

// let arr = ["Бильбо", "Хуильбо"];
// let newArr = arr.map((item) => item.length);
// console.log(newArr);

// Вызов arr.sort() Сортирует массив на месте, меняя в нём порядок элементов

// элементы сортируются как строки
// let arr = [5, 25, 2, 6];
// let sortArr = arr.sort();
// console.log(sortArr);

// function compareNumeric(a, b) {
//   if (a > b) {
//     return 1;
//   }

//   if (a == b) {
//     return 0;
//   }

//   if (a < b) {
//     return -1;
//   }
// }

// let arr = [1, 25, 5, 11, 6];
// // let sortArr = arr.sort(compareNumeric);
// // console.log(sortArr);

// arr.sort(function (a, b) {
//   return a - b;
// });

// console.log(arr);

// let countries = ["Österreich", "Andorra", "Vietnam"];
// alert(
//   countries.sort(function (a, b) {
//     if (a > b) {
//       return 1;
//     } else {
//       return -1;
//     }
//   }),
// );

// alert(countries.sort((a, b) => a.localeCompare(b)));

// Метод arr.reverse - меняет порядок на обратный

// countries.reverse();
// console.log(countries);

// Методы split и join
// split - разбивает строку на массив с раздителем в аргументе

// let names = "Ваня, Коля, Леня";
// let arr = names.split(",");
// for (const name of arr) {
//   console.log(name);
// }

// split - удаляет аргумент - разделитель
// split без аргуметов разбил бы строку на массив букв
// join противоположность split - делает массив строкой с разделителем

// let arr = [1, 2, 3, 4, 5, 6];
// alert(arr.reduce((sum, current) => sum + current, 0));

// Задания

// function camelize(str) {
//   let letters = str.split("-");
//   let camelArr = letters.map((item, index) => {
//     if (index === 1) {
//       return item[0].toUpperCase() + item.slice(1);
//     }

//     return item;
//   });

//   return camelArr.join("");
// }

// console.log(camelize("background-color"));

// 2 Задание

// function filterRange(arr, a, b) {
//   let sortArr = arr.filter((item) => {
//     return item >= a && item <= b;
//   });

//   return sortArr;
// }

// let arr = [5, 3, 8, 1];

// let filtered = filterRange(arr, 1, 4);
// console.log(filtered);
// console.log(arr);

// function filterRangeInPlace(arr, a, b) {
//   for (let i = 0; i < arr.length; i++) {
//     if (a < arr[i] || arr[i] < b) {
//       arr.splice(i, 1); // все элементы начиная с 1
//     }
//   }
// }

// let arr = [5, 3, 8, 1];
// filterRangeInPlace(arr, 1, 4);
// alert(arr);

// let arr = [5, 2, 1, -10, 8];

// alert(
//   arr.sort((a, b) => {
//     return -(a - b);
//   }),
// );

// function copySorted(arr) {
//   let newArr = arr.concat();
//   let newArr2 = newArr.sort(function (a, b) {
//     if (a > b) {
//       return 1;
//     } else {
//       return -1;
//     }
//   });
//   return newArr2;
// }

// let arr = ["HTML", "JavaScript", "CSS"];
// let sorted = copySorted(arr);
// console.log(sorted);

// ----------------- ЗАДАНИЯ САНЯ ---------

// 1 Задание

// function isPalindrome(str) {
//   let word = str.slice();
//   let reverseWord = "";
//   for (let i = str.length - 1; i >= 0; i--) {
//     reverseWord += str[i];
//   }

//   if (reverseWord === word) {
//     return true;
//   } else return false;
// }

// let str = "madam";
// alert(isPalindrome(str));

// function duplicate(arr) {
//   return arr.filter((item, index) => {
//     if (arr.indexOf(item) === index) {
//       return arr.indexOf(item) === index;
//     } else return false;
//   });
// }

// let arr = [1, 2, 2, 3, 3, 4, 5];
// console.log(duplicate(arr));

// let arr = [1, 2, 2, 3, 3, 4, 5];
// let newArr = [];
// arr.forEach((item, index) => {
//   if (arr.indexOf(item) === index) {
//     newArr.push(item);
//   } else return false;
// });

// console.log(newArr);

// function reverseArr() {
//   let arr = [1, 2, 3, 4, 5];
//   let reverseArr = [];
//   let newArr = [];
//   for (let i = arr.length - 1; i >= 0; i--) {
//     reverseArr += [arr[i]];
//     newArr = reverseArr.split("");
//   }
//   console.log(newArr);
// }

// console.log(reverseArr());

// function reverseArr(arr) {
//   let newArr = "";
//   for (let i = arr.length - 1; i >= 0; i--) {
//     newArr += arr[i];
//   }
//   console.log(newArr.split(""));
// }

// let arr = [1, 2, 3, 4, 5];
// console.log(arr);

// reverseArr(arr);

// function reverseArr(arr) {
//   let newArr = arr.reverse();
//   console.log(arr);
// }
// let arr = [1, 2, 3, 4, 5];
// console.log(arr);

// reverseArr(arr);

// Еще один способ

// function reverseArr(arr) {
//   const newArr = [];

//   for (let i = arr.length - 1; i >= 0; i--) {
//     newArr.push(arr[i]);
//   }

//   return newArr;
// }

// const arr = [1, 2, 3, 4, 5];
// console.log(reverseArr(arr));

// -------------------- ПЕРЕБИРАЕМЫЕ ОБЪЕКТЫ ----------

// let mas = [1, 2, 3, 5];
// console.log(typeof mas);

// Symbol.iterator

// let range = {
//   from: 1,
//   to: 5,
// };

// // 1. вызов for..of сначала вызывает эту функцию
// range[Symbol.iterator] = function () {
//   // ...она возвращает объект итератора:
//   // 2. Далее, for..of работает только с этим итератором,
//   // запрашивая у него новые значения
//   return {
//     current: this.from,
//     last: this.to,

//     // 3. next() вызывается на каждой итерации цикла for..of
//     next() {
//       // 4. он должен вернуть значение в виде объекта {done:.., value :...}
//       if (this.current <= this.last) {
//         return { done: false, value: this.current++ };
//       } else {
//         return { done: true };
//       }
//     },
//   };
// };

// // теперь работает!
// for (let num of range) {
//   alert(num); // 1, затем 2, 3, 4, 5
// }

// let range = {
//   from: 1,
//   to: 5,
//   [Symbol.iterator]() {
//     this.current = this.from;
//     return this;
//   },

//   next() {
//     if (this.current <= this.to) {
//       return { done: false, value: this.current++ };
//     } else {
//       return { done: true };
//     }
//   },
// };

// for (const num of range) {
//   console.log(num);
// }

// СТроку - string

// let str = "Привет";
// for (const char of str) {
//   console.log(char);
// }

// let str = "Привет";

// let iterator = str[Symbol.iterator]();

// while (true) {
//   let result = iterator.next();
//   if (result.done) {
//     break;
//   } else {
//     alert(result.value);
//   }
// }

// Есть универсальный метод Array.from, который прнимате объект или
// псевдомассив и делает из него массив и можно использовать метолы
// массивов

// let arrayLike = {
//   0: "Hello",
//   1: "World",
//   length: 2,
// };

// let arr = Array.from(arrayLike);
// console.log(arr);

// Повторение перебираемых объектов

// let obj = {
//   from: 1,
//   to: 5,
//   [Symbol.iterator]() {
//     this.current = this.from;
//     return this;
//   },

//   next() {
//     if (this.current <= this.to) {
//       return { done: false, value: this.current++ };
//     } else {
//       return { done: true };
//     }
//   },
// };

// for (const num of obj) {
//   console.log(num);
// }

// let str = "Привет";

// for (const num of str) {
//   console.log(num);
// }

// let str = "Привет";

// let iterator = str[Symbol.iterator]();
// while (true) {
//   let result = iterator.next();
//   if (result.done) {
//     break;
//   } else {
//     console.log(result.value);
//   }
// }

// ИТЕРИРУЕМЫЕ ОБЪЕКТЫ  - ЭТО ОБЪЕКТЫ, КОТОРЫЕ ПЕРЕБИРАЮТСЯ МЕТОДОМ
// Symbol.iterator

// Псевдомассивы - это объекты, которые содержат индексы и свойства
// а также length

// let arrayLike = {
//   0: "Hello",
//   1: "World",
//   length: 2,
// };

// let range = {
//   from: 1,
//   to: 5,
// };

// let arr = Array.from(range, (num) => num * num);
// console.log(arr);

// -------------------- MAP И SET ------------------
// map - коллекция ключ/значение, как и Object. Но основное отличие
// в том, что Map позволяет использовать ключи любого типа

// new Map() – создаёт коллекцию.
// map.set(key, value) – записывает по ключу key значение value.
// map.get(key) – возвращает значение по ключу или
// undefined, если ключ key отсутствует.
// map.has(key) – возвращает true, если ключ key
// присутствует в коллекции, иначе false.
// map.delete(key) – удаляет элемент (пару «ключ/значение»)
// по ключу key.
// map.clear() – очищает коллекцию от всех элементов.
// map.size – возвращает текущее количество элементов.

// let map = new Map();
// map.set("1", "str1");
// map.set(1, "num1");
// map.set(true, "bool1");

// console.log(map.get(1));
// console.log(map.get("1"));
// console.log(map.size);

// Как видно, map не как object преобразовывает ключи к строке

// Map может использовать объекты в качестве ключей

// let john = { name: "john" };
// let visitsCountMap = new Map();
// visitsCountMap.set(john, 123);
// console.log(visitsCountMap.get(john));

// Использование объектов в качестве ключей в map - важная очень функция

// Перебор в map
// 3 Метода!!

// Map.keys() - возвращает итерируемый объект по ключам
// Map.values - возвращает итерируемый объект по значениям
// Map.entries() - возвращает итерируемый объект по паре ключ значение

// let recipeMap = new Map([
//   ["Огурец", 500],
//   ["Помидор", 1000],
//   ["Клубника", 1500],
// ]);

// for (const vegetables of recipeMap.keys()) {
//   console.log(vegetables);
// }

// for (const price of recipeMap.values()) {
//   console.log(price);
// }

// for (const all of recipeMap.entries()) {
//   console.log(all);
// }

// Map также имеет foreach

// recipeMap.forEach((value, key, recipeMap) => {
//   recipeMap.set(key, value * 2);
// });
// console.log(recipeMap);

// const doubleMap = new Map(
//   Array.from(recipeMap, ([key, value]) => {
//     return [key, value * 2];
//   }),
// );
// console.log(doubleMap);

// const doubleMap = new Map();

// for (let [key, value] of recipeMap) {
//   doubleMap.set(key, value * 2);
// }
// console.log(doubleMap);

// Object.entries: Map из Object
// При создании Map мы можем указать массив с парами ключ-значение
// для инициализации

// let map = new Map([
//   ["1", "str1"],
//   [1, "num1"],
//   [true, "bool1"],
// ]);
// console.log(map.get(true));

// Если у нас уже есть обычный объект и мы хотели бы создать Map
// из него, то поможет Object.entries(obj)

// let obj = {
//   name: "john",
//   age: 30,
//   height: 191,
// };

// let map = new Map(Object.entries(obj));
// console.log(map.get("name"));

// Object.fromEntries делает противоположное!!! --------------

// let map = new Map();
// map.set("Огурец", 500);
// map.set("Помидор", 1000);
// map.set("Сыр", 2000);

// let obj = Object.fromEntries(map.entries());
// console.log(obj);

// Объект SET - особый вид коллекции, где каждое значение может
// появляться ровно один раз

// !!! МЕТОДЫ
// new Set(iterable); - создает Set, и если в качестве аргумента
// был предоставлен итерируемый объект, то копирует его значение
// в новый Set

// set.add(value) - добавляет значение value(если оно есть, то
// ничего не делает), возвращает тот же объект Set

// set.delete(value) - удаляет значение value, возавращает boolean
// true, если value было в множестве на момент вызова, иначе false

// set.has(value) - возваращет true, если value было в множестве на
// момент вызова, иначе false

// set.clear() - удаляет все имеющиеся значения

// set size - возвращает количество элементов во множестве.

// Основная изюминка то, что при повторных вызовах set.add() с одним
// и тем же значением ничего не происходит, за счет этого как раз
// и получается, что каждое значение появляется один раз

// let set = new Set();

// let john = { name: "john" };
// let pete = { name: "pete" };
// let mary = { name: "mary" };
// let lol = { name: "lol" };

// // Считаем гостей, которые приходят несколько раз

// set.add(john);
// set.add(pete);
// set.add(mary);
// set.add(john);
// set.add(mary);
// set.add(lol);

// // set хранит только три уникалных значения
// console.log(set);

// console.log(set.size);

// Мы можем перебрать содержимое объекта set как с помощью
// forEach, так и с помощью forOf

// let set = new Set(["апельсин", "яблоко", "банан"]);

// // for (const value of set) {
// //   console.log(value);
// // }

// set.forEach((value, valueAgain, set) => {
//   console.log(value);
// });

// Задачи !!!!

// function unique() {
//   let arr = [
//     "Hare",
//     "Krishna",
//     "Hare",
//     "Krishna",
//     "Krishna",
//     "Krishna",
//     "Hare",
//     "Hare",
//     ":-O",
//   ];

//   let set = new Set(arr);
//   console.log(set);
// }

// unique();

// function unique(arr) {
//   return new Set(arr);
// }

// let arr = [
//   "Hare",
//   "Krishna",
//   "Hare",
//   "Krishna",
//   "Krishna",
//   "Krishna",
//   "Hare",
//   "Hare",
//   ":-O",
// ];

// console.log(unique(arr));

// function unique(arr) {
//   return Array.from(new Set(arr));
// }
// let arr = [
//   "Hare",
//   "Krishna",
//   "Hare",
//   "Krishna",
//   "Krishna",
//   "Krishna",
//   "Hare",
//   "Hare",
//   ":-O",
// ];
// console.log(unique(arr));

// function aclean(arr) {}
// let arr = ["nap", "teachers", "cheaters", "PAN", "ear", "era", "hectares"];

// console.log(aclean(arr));

// function aclean(arr) {
//   let map = new Map();
//   let arrInStr;

//   for (const word of arr) {
//     let lowerCased = word.toLowerCase().split("");
//     let sorted = lowerCased.sort(function (a, b) {
//       if (a > b) {
//         return 1;
//       } else return -1;
//     });

//     arrInStr = sorted.join("");

//     if (!map.has(arrInStr)) {
//       map.set(arrInStr, word);
//     }
//   }
//   return Array.from(map.values());
// }

// let arr = ["nap", "teachers", "cheaters", "PAN", "ear", "era", "hectares"];

// console.log(aclean(arr));

// let map = new Map();
// map.set("name", "john");
// let keys = Array.from(map.keys());
// console.log(keys);

// keys.push("more");
// console.log(keys);
