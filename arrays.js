//arrays in js
let pnames = ["Realme", "redmi", "Mac", "lenovo"]; //literal syntax
let price = new Array(30000, 20000, 90000, 40000); //object syntax
//literal syntax is best
console.log(pnames[0]);

for (let names of pnames) {
  console.log(names);
}
//for each method
let names = pnames.forEach((values) => {
  //callback functions
  console.log(values);
});
//To add
//1.push()
//2.unshift()
//3.splice()
pnames.push("Oneplus"); //push()
console.log(pnames);
pnames.unshift("Oppo");
console.log(pnames);
pnames.splice(2, 0, "Nokia", "Motto");
console.log(pnames);
//Replace
pnames[2] = "Samsung";
console.log(pnames);
//Delete
//pop(),shift(),delete operator
pnames.pop();
console.log(pnames);
pnames.shift();
console.log(pnames);
//delete pnames[3];
console.log(pnames);
//To know length
console.log(pnames.length);
//To get portion of array value
console.log(pnames.slice(2, 4));
console.log(pnames.slice(-4, -2));
//sort
console.log(pnames.sort());
//Reverse
console.log(pnames.reverse());
console.log(price.sort());
console.log(price.reverse());
//array new methods(ES6+)
//Reduce()
let sum = price.reduce((Total, val) => {
  return Total + val;
});
console.log(sum);
//map()
const offprice = price.map((val) => {
  return val - 5000;
});
console.log(offprice);
// concate arrays
//spread operator
const pnames1 = ["Iphone", "Dell"];
console.log(pnames.concat(pnames1));
//spread operator
let pnames2 = [...pnames, ...pnames1];
console.log(pnames2);

//we need to explore remaining methods
