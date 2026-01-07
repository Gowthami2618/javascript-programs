// get elements
let btnValue = document.getElementById("demo");
let infoValue = document.getElementById("info");
let uname = document.getElementById("firstName");

// functions
function first() {
  alert("Hii");
}

function second() {
  alert("Hello");
}

const overlogic = () => {
  infoValue.style.color = "blue";
};

const outlogic = () => {
  infoValue.style.color = "black";
};

const unamevalue = () => {
  infoValue.textContent = "Welcome " + uname.value;
};

// event listeners
btnValue.addEventListener("click", first);
btnValue.addEventListener("click", second);

infoValue.addEventListener("mouseover", overlogic);
infoValue.addEventListener("mouseout", outlogic);

uname.addEventListener("input", unamevalue);
