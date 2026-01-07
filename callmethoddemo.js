//call method
const studentInfo = {
  studentDetails: function (age, qualification) {
    return this.fname + " " + this.lname + " " + age + " " + qualification;
  },
};

const student = {
  fname: "Gowthami",
  lname: "Tata",
};
console.log(studentInfo.studentDetails.call(student, 20, "B.Tech"));
