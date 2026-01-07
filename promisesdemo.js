//promises syntax
const movieRating = new Promise((resolve, reject) => {
  let rating = 3.5;
  if (rating >= 4.0) {
    resolve("Hit Movie");
  } else {
    reject("waste of time");
  }
});
movieRating
  .then((result) => {
    console.log(result);
  })
  .catch((result) => {
    console.log(result);
  });
