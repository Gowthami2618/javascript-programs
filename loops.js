//numbers from 1 to 10
for (i = 0; i <= 10; i++) {
  console.log(i);
}
//while loop
while (i <= 10) {
  console.log(i);
  i++;
}

//do while loop
i = 0;
do {
  console.log(i);
  i++;
} while (i < 10);

//ESX new loops
//for of
//for in
//These two loops are used to work with iterables(string,array,object)
//for in
let pname = ["LG", "vivo", "samsung"];
for (let names in pname) {
  console.log(pname[names]);
}
//for of
let pname1 = ["LG", "vivo"];
for (let names of pname1) {
  console.log(names);
}
//for objects
let cInfo = {
  ID: 101,
  Name: "pooja",
  place: "MTM",
};
//for in
for (let info in cInfo) {
  console.log(cInfo[info]);
}
//for of works with arrays
//for in works with objects
