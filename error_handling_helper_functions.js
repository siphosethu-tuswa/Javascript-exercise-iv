
function validateInput(input) {
  if (typeof input !== "string") {
    return { valid: false, message: "Input must be text" };
  }
  const cleaned = input.trim();
  if (cleaned === "") {
    return { valid: false, message: "Input cannot be empty" };
  }
  if (cleaned.length < 3) {
    return { valid: false, message: "Input must be at least 3 characters" };
  }
  if (cleaned.length > 20) {
    return { valid: false, message: "Input must be 20 characters or fewer" };
  }
  return { valid: true, message: "Input is valid" };
}

console.log(validateInput("Siphosethu"));  
console.log(validateInput("   "));         
console.log(validateInput("Hi"));           
console.log(validateInput(42));            

function demonstrateErrors() {
  const tests = [
    function () { return missingVariable; },                
    function () { const user = null; return user.name; },   
    function () { const x = 5; x(); },                
    function () { return JSON.parse("{bad json}"); },      
    function () { return new Array(-1); },                
    function () { return decodeURIComponent("%"); },       
    function () { throw new Error("My own custom error"); }
  ];

  for (let i = 0; i < tests.length; i++) {
    try {
      tests[i]();
    } catch (error) {
      console.log(error.name + ": " + error.message);
    }
  }
}
demonstrateErrors();



function capitalize(text) {
  if (text === "") return "";
  return text[0].toUpperCase() + text.slice(1).toLowerCase();
}

function reverseString(text) {
  return text.split("").reverse().join("");
}

function countVowels(text) {
  let count = 0;
  for (let letter of text.toLowerCase()) {
    if ("aeiou".includes(letter)) count++;
  }
  return count;
}

function countWords(text) {
  const trimmed = text.trim();
  if (trimmed === "") return 0;
  return trimmed.split(" ").length;
}

function isPalindrome(text) {
  const lower = text.toLowerCase();
  return lower === reverseString(lower);
}

function truncate(text, maxLength) {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + "...";
}

console.log(capitalize("jAVAscript"));             
console.log(reverseString("hello"));               
console.log(countVowels("Javascript"));           
console.log(countWords("I love coding"));         
console.log(isPalindrome("Level"));               
console.log(isPalindrome("hello"));               
console.log(truncate("Front-End Web Development", 9));  


function sumArray(numbers) {
  let total = 0;
  for (let i = 0; i < numbers.length; i++) total += numbers[i];
  return total;
}

function averageArray(numbers) {
  if (numbers.length === 0) return 0;
  return sumArray(numbers) / numbers.length;
}

function findMax(numbers) {
  let max = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) max = numbers[i];
  }
  return max;
}

function findMin(numbers) {
  let min = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] < min) min = numbers[i];
  }
  return min;
}

function removeDuplicates(items) {
  const unique = [];
  for (let i = 0; i < items.length; i++) {
    if (!unique.includes(items[i])) unique.push(items[i]);
  }
  return unique;
}

function getEvenNumbers(numbers) {
  const evens = [];
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) evens.push(numbers[i]);
  }
  return evens;
}

function sortAscending(numbers) {
  return [...numbers].sort((a, b) => a - b);
}

const data = [5, 3, 8, 3, 1, 8, 10];
console.log(sumArray(data));          
console.log(averageArray(data));      
console.log(findMax(data));         
console.log(findMin(data));           
console.log(removeDuplicates(data)); 
console.log(getEvenNumbers(data));    
console.log(sortAscending(data));     
console.log(data);                    