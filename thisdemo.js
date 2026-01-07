//this keyword importance
const einfo = {
  fname: "Gowthami",
  lname: "Tata",
  function() {
    return this.fname + " " + this.lname;
  },
};
console.log(einfo.function());
