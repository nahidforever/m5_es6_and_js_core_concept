// map, filter, find, foreach, reduce

let arr = [10, 20, 30, 40, 50];

const phones = [
  {
    name: "iPhone 14 pro",
    price: 90000,
  },
  {
    name: "iPhone 14 pro",
    price: 92000,
  },
  {
    name: "Google pixel 10 pro",
    price: 95000,
  },
  {
    name: "Motorola G85",
    price: 24000,
  },
  {
    name: "iPhone 16 pro",
    price: 135500,
  },
  {
    name: "Samsung S25 ultra",
    price: 112500,
  },
  {
    name: "Samsung j5",
    price: 9000,
  },
];

// // map - update/modify element of an array ***

let updatedArr = arr.map((elem, index, array) => elem * 2);
// console.log(updatedArr);

// Filter method -- Filter multiple elements ***

let overEighteen = arr.filter((elem) => elem > 18);

let richPhone = phones.filter(
  (elem) => elem.price > 100000 && elem.name.includes("iPhone"),
);
// console.log(overEighteen, richPhone);

// Find method -- find a single element ***

const findThirty = arr.find((elem) => elem === 30);
const reachPhones = phones.find((elem) => elem.price > 100000);
// console.log(findThirty)
// console.log(reachPhones);

// foreach

// foreach -- Just loop iterate ***
phones.forEach((elam) => {
  // console.log(elam);
});

// Reduce method -- optional  ****

const summation = phones.reduce((acc, elem) => acc + elem.price, 0);
console.log(summation);
