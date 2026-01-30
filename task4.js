/*
Task 4 (Hard)
Reverse the words of a sentence. Only the position of the word will be reversed. check out the output

Input: const statement = 'I am a hard working person'

Output:

'person working hard a am I'
*/
const statement = "I am a hard working person";
let words = statement.split(" ");
let reverseWord = words.reverse();
let finalResult = reverseWord.join(" ");
console.log(finalResult);

//using loop
let words1 = statement.split(" ");
let resultArr = [];

for (let i = words.length - 1; i >= 0; i--) {
  resultArr.push(words1[i]);
}

console.log(resultArr.join(" "));
