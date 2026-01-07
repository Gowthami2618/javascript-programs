//es6 plus features
//defining multi line strings
//with backtick
let desc = `college is best
No.of recruitments
good environment
better facilities`;
console.log(desc);
//backtick
//string interpolation
let fName = "Gowthami";
let surname = "Tata";
console.log(`${fName} ${surname}`);
//array destructing
let pname = ["Realme", "LG", "vivo"];
let [brand1, brand2, brand3] = pname;
console.log(brand1);
console.log(brand2);
console.log(brand3);
//object destructing
const movieInfo = {
  moviename: "Bahubali",
  Director: "Rajamouli",
  producer: "shobu yarlagadda",
};
let { moviename, Director, producer } = movieInfo;
console.log(moviename);
console.log(Director);
console.log(producer);
