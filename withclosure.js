// with closure
const counterres = () => {
  let counter = 0; // private variable (closure)

  return () => {
    counter++;
    return counter;
  };
};

const count = counterres();

console.log(count());
console.log(count());
console.log(count());
