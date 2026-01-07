const movieInfo = {
  Title: "OG",
  Hero: "PSPK",
  Director: "sujeeth",
};
//To get specific property
console.log(movieInfo.Director); //dot property
console.log(movieInfo["Hero"]); //accesser
for (let info in movieInfo) {
  console.log(movieInfo[info]);
}
//object.keys
Object.keys(movieInfo).forEach((key) => {
  console.log(key);
});

//object.values
Object.values(movieInfo).forEach((value) => {
  console.log(value);
});
//object.entries
Object.entries(movieInfo).forEach((entry) => {
  console.log(entry[0] + " " + entry[1]);
});
// nested objects
const myObj = {
  name: "John",
  age: 30,
  cars: [
    { name: "Ford", models: ["Fiesta", "Focus", "Mustang"] },
    { name: "BMW", models: ["320", "X3", "X5"] },
    { name: "Fiat", models: ["500", "Panda"] },
  ],
};
console.log(myObj.cars[0].models);
//cart object
const cartItems = {
  Items: [
    { pid: 1, pname: "Drone", price: 20000 },
    { pid: 2, pname: "AC", price: 30000 },
  ],
  shipadd: {
    addressline1: "MTM",
    addressline2: "GUNTUR",
  },
  userInfo: {
    userId: "123",
    userName: "pooji",
  },
};
console.log(cartItems.userInfo.userName);
