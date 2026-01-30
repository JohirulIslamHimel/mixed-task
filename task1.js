/*Task 1
Write a JavaScript code to reverse the array colors without using the reverse method.

Input: const colors = ['red', 'blue', 'green', 'yellow', 'orange']

Output:

['orange', 'yellow', 'green', 'blue', 'red']
*/
const colors = ["red", "blue", "green", "yellow", "orange"];
//using for of loop
let reverseColors = [];
for (const color of colors) {
  reverseColors.unshift(color);
}
console.log(reverseColors);

//using traditional for loop
let rev_colors = [];
for (let i = 0; i < colors.length; i++) {
  const color1 = colors[i];
  rev_colors.unshift(color1);
}
console.log(rev_colors);

//using reverse loop
let rev_rev_colors = [];
for (let i = colors.length - 1; i >= 0; i--) {
  let color2 = colors[i];
  console.log(color2);
  rev_rev_colors.push(color2);
}
console.log(rev_rev_colors);
