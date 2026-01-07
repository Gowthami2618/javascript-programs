// Promise function
const movieRating = () => {
  return new Promise((resolve, reject) => {
    let rating = 4.5;

    if (rating >= 4.5) {
      resolve("Hit Movie");
    } else {
      reject("Waste of time");
    }
  });
};

// Async function to consume the promise
const result = async () => {
  try {
    const data = await movieRating(); // waits for promise
    console.log(data);
  } catch (error) {
    console.log(error);
  }
};

// Function call
result();
