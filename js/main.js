// console.log("0")
// console.log("1")
// console.log("2")
// console.log("3")
// console.log("4")

for(var i = 0;i<5;i++){
    console.log(i)
}

console.log("-----------------------------------------");
// for in
var person = {
    firstName:"Ali",
    lastName :"Dreshaj",
    age :22
};
var text = '';

var z;
for(z in person){
    text = text + person[z] + " ";
}
console.log(text);

console.log("---------------------------------------------");
var names = ["Saimir","Dion","Lavdim"];
var y;
for(y of names){
    console.log(y);
}
console.log("----------------------------------");
var txt = "javascript";
var j;
for(j of txt){
    console.log(j);
}
console.log("------------------------------------");
// while loop
var j = 0;
while(j<5){
    j = j+1;
    console.log(j);
}
console.log("-------------------");
var i = 1;
do{
    i = i+1;
    console.log(i);
}while(i<5);
console.log("-----------------------------------");

// array
var cars = ["Audi","BMW","Mercedes","Porsche"];
for(var c = 0;c<cars.length;c++){
    console.log(cars[c]);
}

console.log("-----------------------------------");

var students = ["Sajmir","Dion","Lavdim","Olta"];

var names_input = document.getElementById("name_input");
var btnAdd = document.getElementById("btnAdd");
var btnShow = document.getElementById("btnShow");

btnAdd.onclick = function(){
    students.push(names_input.value);
}
btnShow.onclick = function(){
    for(i=0;i<students.length;i++){
        document.write(students[i]+ '<br>');
    }
}

