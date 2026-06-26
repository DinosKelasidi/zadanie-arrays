"use strict";
// ----------------- ЗАДАНИЯ САНЯ ---------

// 1 Задание

// function isPalindrome(str) {
//   let word = str.slice();
//   let reverse = "";

//   for (let i = word.length - 1; i >= 0; i--) {
//     reverse += word[i];
//   }

//   return reverse === word;
// }
// let str = "madam";
// console.log(isPalindrome(str));

// 2 Задание
// function duplicate(arr) {
//   let arrDuplicate = arr.filter((item, index) => {
//     return arr.indexOf(item) === index;
//   });

//   return arrDuplicate;
// }

// let arr = [1, 2, 2, 3, 4, 4, 4, 5];
// console.log(duplicate(arr));

// let arr = [1, 2, 2, 3, 4, 4, 4, 5];
// let newArr = [];

// arr.forEach((item, index) => {
//   if (arr.indexOf(item) === index) {
//     newArr.push(item);
//   } else return false;
// });
// console.log(newArr);

// 3 Задание

// function reverseArr(arr) {
//   let reverse = [];
//   let newArr = [];
//   for (let i = arr.length - 1; i >= 0; i--) {
//     reverse += arr[i];
//     newArr = reverse.split("");
//   }

//   return newArr;
// }

// let arr = [1, 2, 3, 4, 5];
// console.log(reverseArr(arr));

// function reverseArr(arr) {
//   let newArr = "";
//   for (let i = arr.length - 1; i >= 0; i--) {
//     newArr += arr[i];
//   }
//   console.log(newArr.split(""));
// }
// let arr = [1, 2, 3, 4, 5];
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
//   let newArr = [];

//   for (let i = arr.length - 1; i >= 0; i--) {
//     newArr.push(arr[i]);
//   }

//   return newArr;
// }
// let arr = [1, 2, 3, 4, 5];
// console.log(reverseArr(arr));

// function countElements(arr) {
//   const count = new Map();

//   for (const item of arr) {
//     if (count.has(item)) {
//       count.set(item, count.get(item) + 1);
//     } else {
//       count.set(item, 1);
//     }
//   }
//   return count;
// }

// const arr = ["a", "b", "a", "c", "b", "a"];
// console.log(countElements(arr));

// Последнее Задание

// function chunkyArray(arr, size) {
//   let result = [];

//   for (let i = 0; i < arr.length; i += size) {
//     const chunky = arr.slice(i, i + size);
//     result.push(chunky);
//   }

//   return result;
// }
// const arr = [1, 2, 3, 4, 5, 6, 7];
// console.log(chunkyArray(arr, 3));
