// Rest operator ***

function myFunc(a, b, c, d, ...rest) {
  console.log(a, b, c, d, rest);
}

myFunc(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

// Spread operator ***
// Array

let arr = [10, 20, 30];
console.log(...arr);

let arr2 = [...arr]; // copy independently

console.log(Math.max(...arr));
console.log(Math.min(...arr));
// Object

const obj = {
  name: "Nahid",
  roll: 20,
};

const obj2 = { ...obj }; // copy independently
// const obj2 = obj;

obj.name = "Megh Islam";
obj.roll = 25;

console.log(obj2);
