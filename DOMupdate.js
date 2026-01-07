//Dom manipulation methods
document.getElementById("first").innerHTML = "BTech college";
document.getElementById("second").style.color = "red";
const element = document.createElement("h2");
element.innerText = "Welcome to CAI";
document.body.appendChild(element);
document.getElementById("second").setAttribute("class", "highlighted");
