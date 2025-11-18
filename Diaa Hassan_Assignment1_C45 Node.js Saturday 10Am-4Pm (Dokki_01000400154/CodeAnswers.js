// Question One : Coding Questions
// 1 :
console.log("-------------------------Question 1----------------------");
function convertAndAdd(str) {
  str = Number(str);
  return str + 7;
}
console.log(convertAndAdd("123"));
// ------------------------------------------------------------------------
// 2 :
console.log("-------------------------Question 2----------------------");
function checkIfFalsy(value) {
  value = Boolean(value);
  return value === false ? "Invalid" : "Valid";
}
console.log(checkIfFalsy(0));
// ------------------------------------------------------------------------
// 3 :
console.log("-------------------------Question 3----------------------");
function checkIfEven(arr = []) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      continue;
    }
    console.log(arr[i]);
  }
}
checkIfEven([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
// -------------------------------------------------------------------------
// 4 :
console.log("-------------------------Question 4----------------------");
function filterMethod(arr = []) {
  const result = arr.filter((a) => {
    return a % 2 === 0;
  });
  return result;
}
console.log(filterMethod([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));
// -------------------------------------------------------------------------
// 5 :
console.log("-------------------------Question 5----------------------");
function mergeTwoArrays(arr1 = [], arr2 = []) {
  let res = [...arr1, ...arr2];
  return res;
}
console.log(mergeTwoArrays([1, 2, 3], [4, 5, 6]));
// --------------------------------------------------------------------------
// 6 :
console.log("-------------------------Question 6----------------------");
function weekDays(value) {
  switch (value) {
    case 1:
      return "Sunday";
    case 2:
      return "Monday";
    case 3:
      return "Tuesday";
    case 4:
      return "Wednesday";
    case 5:
      return "Thursday";
    case 6:
      return "Friday";
    case 7:
      return "Saturday";
    default:
      return "PLease enter a valid number from 1 -> 7";
  }
}
console.log(weekDays(1));
// --------------------------------------------------------------------------
// 7 :
console.log("-------------------------Question 7----------------------");
function theLengthOfArrayUsingMap(arr) {
  const result = arr.map((i) => {
    return i.length;
  });
  return result;
}
console.log(theLengthOfArrayUsingMap(["a", "ab", "abc"]));
// --------------------------------------------------------------------------
// 8 :
console.log("-------------------------Question 8----------------------");
function divisbleBy3And5(value) {
  return value % 3 === 0 && value % 5 === 0
    ? "Divisible by both"
    : "Not divisible by both";
}
console.log(divisbleBy3And5(15));
// ---------------------------------------------------------------------------
// 9 :
console.log("-------------------------Question 9----------------------");
const squareOfNumber = (value) => value ** 2;
console.log(squareOfNumber(5));
// ---------------------------------------------------------------------------
// 10 :
console.log("-------------------------Question 10----------------------");
function destructingAnObject(obj) {
  const { name, age } = obj;
  return `${name} is ${age} years old`;
}
console.log(destructingAnObject({ name: "John", age: 25 }));
// ----------------------------------------------------------------------------
// 11 :
console.log("-------------------------Question 11----------------------");
function infiniteNumberOfParameters(...values) {
  let calc = 0;
  for (let i = 0; i < values.length; i++) {
    calc += values[i];
  }
  return calc;
}
console.log(infiniteNumberOfParameters(1, 2, 3, 4, 5));
// ----------------------------------------------------------------------------
// 12 :
console.log("-------------------------Question 12----------------------");
function promise() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}
promise().then((result) => {
  console.log(result);
});
// -----------------------------------------------------------------------------
// 13 :
console.log("-------------------------Question 13----------------------");
function getTheLargestNumber(arr) {
  let max = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}
console.log(getTheLargestNumber([1, 2, 8, 5, 4]));
// -----------------------------------------------------------------------------
// 14 :
console.log("-------------------------Question 14----------------------");
function objectKeysToArray(obj) {
  return Object.keys(obj);
}
console.log(objectKeysToArray({ name: "John", age: 30 }));
// ------------------------------------------------------------------------------
// 15 :
console.log("-------------------------Question 15----------------------");
function splitStringToArray(str)
{
  return str.split(" ");
}
console.log(splitStringToArray("The quick brown fox"))
// -------------------------------------------------------------------------------