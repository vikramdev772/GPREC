/**
 * Q1. Reverse the Fruit Basket 🔄
 * ------------------------------------------------------------
 * Reverse the given array WITHOUT using the built-in reverse() method.
 * 
 * Logic:
 *   - Use two pointers: one at the start and one at the end.
 *   - Swap the elements at these pointers.
 *   - Move the pointers toward each other until they meet in the middle.
 *   - This reverses the array in-place.
 * ------------------------------------------------------------
 */

let fruits = ["🥕", "🍏", "🍎", "🥭", "🍅", "🍑"];

console.log("Original basket:", fruits.join(" "));
let a,b;
for(let i of fruits && fruits.indexOf(i)<=((fruits.length)/2)){
  temp=fruits[fruits.indexOf(i)];
  fruits[fruits.indexOf(i)]=fruits[fruits.length-fruits.indexOf(i)];
  fruits[fruits.length-fruits.indexOf(i)]=temp;
}
console.log("Reversed basket:", fruits.join(" "));

// Expected output: 🍑 🍅 🥭 🍎 🍏 🥕
