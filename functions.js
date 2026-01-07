//functions in js
function showMsg() {
  console.log("Hii");
}
showMsg();

//function vth parameters
function sumOfNumbers(a, b) {
  console.log("sum:" + (a + b));
}
sumOfNumbers(10, 10);

//function vth return value
function mulRes(a, b) {
  //here a,bare parameters
  return a * b;
}
const val = mulRes(10, 20); //10,20 are arguments
console.log("Res:" + val);
//ES6 new function
//arrow function
const first = () => {
  console.log("Arrow function Demo");
};
first();

//arrow functions vth parameters
const addNum = (a, b) => {
  //arrow function in simple way(if it is contains i statement)
  console.log("sum:" + (a + b));
};
addNum(10, 30);

addnum1(10, 30);
const addnum1 = (a, b) => a + b;
console.log("sum:", addnum1(10, 30));
//arrow function vth return value
const mulnum = (a, b) => {
  return a * b;
};
const res = mulnum(10, 20);
console.log("res:", +res);
//in simple way
const mulNum1 = (a, b) => a * b;
const res1 = mulnum1(10, 3);
console.log("result:" + res1);
