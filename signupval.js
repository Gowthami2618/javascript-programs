//validation logic
function validate() {
  //request data gathering logic
  let uname = document.getElementById("username").value;
  let pwd = document.getElementById("password").value;
  let regex = /[a-z][A-Z]/;
  let mobile = document.getElementById("phone").value;
  let regex1 = /[0-9]/;
  let cpwd = document.getElementById("cpass").value;
  let dob = document.getElementById("dob").value;
  let qualif = document.getElementById("qualification").value;
  let resume = document.getElementById("resume").value;
  let gender = document.querySelector('input[name="gender"]:checked');
  let shift = document.querySelector('input[name="shift"]:checked');
  let skills = document.getElementById("skills").value;

  //validation logic
  if (uname == "") {
    alert("Please enter username");
    return false;
  }
  if (pwd == "") {
    alert("Please enter password");
    return false;
  }
  if (pwd.length <= 8 || pwd.length >= 12) {
    alert("password should be minimum 8 characters or maximum 12 characters");
  }
  if (!regex.test(pwd)) {
    alert("Password should be combination of small and capital letters");
    return false;
  }
  if (cpwd == "") {
    alert("Please confirm the password");
    return false;
  }
  if (pwd !== cpwd) {
    alert("Password do not match");
    return false;
  }
  if (!gender) {
    alert("Please select gender");
    return false;
  }
  if (mobile == "") {
    alert("please enter mobile number");
    return false;
  }
  if (mobile.length != 10) {
    alert("mobile number should be 10 digits");
    return false;
  }
  if (!regex1.test(mobile)) {
    alert("mobile number should only contain digits");
    return false;
  }
  if (dob == "") {
    alert("please select date of birth");
    return false;
  }
  if (qualif == "") {
    alert("please select qualification");
    return false;
  }
  if (skills == "") {
    alert("please select atleast one skill");
    return false;
  }
  if (!shift) {
    alert("Please select preferred shift");
    return false;
  }

  if (resume == "") {
    alert("please upload resume");
    return false;
  }
  alert("registration successfully completed");
  return true;
}
