const randomNumber = new Promise((resolve, reject) => {
  const num = Math.floor(Math.random() * 10) + 1; // 1 to 10
  console.log(num);
  if (num > 4) {
    resolve("positive");
  } else {
    reject("negative");
  }
});

randomNumber
  .then((result) => {
    console.log(result); // fulfilled state
  })
  .catch((error) => {
    console.log(error); // rejected state
  });
