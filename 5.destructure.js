// Array destructure

let arr = [10, 20, 30, 40, 50, 60, 70];

// let ten = arr[0];
// let fourty = arr[3];
// let fifth = arr[5];

let [ten, twenty, thirty, , , sixty] = arr;

console.log(ten, twenty, sixty);

// Object destructure
let person = {
  name: "Nahid",
  roll: 29,
  address: {
    city: "Dhaka",
    country: "Bangladesh",
    street: {
      roadNumber: "27 Ab 10",
      test: "test",
    },
  },
  isMarried: false,
  isMillioner: false,
  homeTown: null,
  hobby: ["Reading", "Traveling", "Watching movie"],
};

let {
  roll: myRoll,
  name: myName,
  address: {
    city,
    country: nationality,
    street: { roadNumber, test },
  },
} = person;

// let name = person.name;
// let roll = person.roll;

console.log(myRoll, myName, city, nationality, roadNumber, test);
