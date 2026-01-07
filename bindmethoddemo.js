//Bind method demo
const empInfo = {
  empId: 2001,
  empName: "Gowthami Tata",
  empDetails: function () {
    return this.empId + " " + this.empName;
  },
};
const employee = {
  empId: 3001,
  empName: "Ram Naragam",
};
console.log(empInfo.empDetails.bind(employee));
