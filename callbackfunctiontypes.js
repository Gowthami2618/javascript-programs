//callnack with anonymous function
let prices = [10000, 20000, 30000, 50000];
const newPrices = prices.map((val) => {
  return val - 5000;
});
console.log(newPrices);
//callback with named function
function sample() {
  console.log("hi");
}
function demo(callback) {
  return callback();
}
const result = demo(sample);
console.log(result);
