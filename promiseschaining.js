//promises chaining
const cleanRoom = () => {
  return new Promise((resolve, reject) => {
    resolve("Room is cleaned");
  });
};
const removeGarbage = (message) => {
  return new Promise((resolve, reject) => {
    resolve(message + " | Garbage is removed");
  });
};
const winIcecream = (message) => {
  return new Promise((resolve, reject) => {
    resolve(message + " | Icecream is won");
  });
};
/*
cleanRoom()
  .then((result) => {
    return removeGarbage(result);
  })
  .then((result) => {
    return winIcecream(result);
  })
  .then((finalResult) => {
    console.log("Finished: " + finalResult);
  })
  .catch((error) => {
    console.log("Error: " + error);
  });
  */
//execute all at once
Promise.all([cleanRoom(), removeGarbage("Start"), winIcecream("Start")]).then(
  (messages) => {
    console.log("All tasks completed");
  }
);
