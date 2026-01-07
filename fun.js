//Rest parameter
const demo = (a, b, ...c) => {
  console.log(a);
  console.log(b);
  console.log(c);
};
demo(30, 20, 10, 40, 50);

//default parameters
const addNum = (a = 10, b) => {
  console.log(a + b);
};
addNum(30);
