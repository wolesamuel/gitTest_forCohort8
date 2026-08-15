//let movie = {
// // //     title : "Ayefele",
// // //     duration : "1 hr",
// // //     producer : "Samuel",
// // // }

// // // console.log(movie)

// // // movie.review = 288;
// // // console.log(movie);

// // const Samuel = {
// //     Age: 30,
// //     School: "Eksu",
// //     Wife: "Ayotomi",
// // }

// // console.log(Samuel)

// // Samuel.occupations = "Software Engineer";
// // Samuel.Skill={Leader:"FASA"};
// // console.log(Samuel);

// // delete Samuel["occupations"]
// // console.log(Samuel);


// // for(let i=0; i <=10; i++){
// // console.log(i*2)   
// // }

//Functions
 function greet(name, lastName) {
console.log("Hello" + " " + name + " " + lastName);
}
greet("John", "Oyedokun");

//For Loop
for (let i = 0; i<=6; i++)
{console.log(i*2)}


//While Loop
let x= 5;
while (x <= 50){
    console.log(x+=5)
}

//The do...while loop
let Oyewole = 1;
do{console.log(Oyewole++)
}while (
    Oyewole<=6
);


//Another way to write a condition
const Mary = 28;
const Mummy = 10;

const who= Mummy>Mary?"Mary is Your Wife": "Mummy is your Mother"; //?- represent if condition and : represent if the conditionm is false
console.log(who)

//Switch Statement
let age=18
switch(age) {
    case 18:
        console.log("You cannot Vote");
        break;
    case !18:
        console.assert.log("You can vote");
        break;
}


for(let p = 2; p<=16; p++)
console.log(p)

let w = 2;
while (w<=20) {
    console.log(w*2);
    w++
}


let wole=1;
do{console.log(wole*5), wole++}
while(wole<=30);


let d=60;
if( d>=70){
    console.log("A");
}else if(d>=60){
    console.log("B");
}else if(d>=50){
    console.log("C");
}else if(d>=45){
    console.log("D");
}else
{console.log("You Failed!")}


let family =["Olufemi", "Victoria", "Taiwo", "Bimbo", "Kehinde", "Samuel"];
// family.push("Mary")
// family.pop(Mary);
console.log(family.length)
for(let familyName=0; familyName<family.length; familyName++)
{console.log("OYEWOLE" + " "+ family[familyName])}


for (let A = 0; A<=12; A++ ){
    console.log(A*3)
}


let loginAttempts= 0;
while(loginAttempts<3){
    console.log(`attempt number ${loginAttempts}`)
    loginAttempts++
}

let scores= [20,12,25,15];
for(let addNum=0; addNum<scores.length; addNum++){
    console.log(scores[addNum] + 20)
}


let Students=["Samuel", "Isaac", "Mary", "Flush"];
for(let names=0; names<Students.length; names++){
    console.log("TECHIE" + " "+ Students[names])
}

let wifeFamily=["Sure4Me", "Seyi", "Martha", "Mary", "Ayo"];
for(let surName=0; surName<wifeFamily.length; surName++){
console.log("IPINSOKAN" + " " + wifeFamily[surName])
}


function Welcome(name){
    console.log(`Welcome Home ${name}`)
}

Welcome("Samuel")


function ageCheck(age){
    return age >=18
}

let estherAge= ageCheck(30)
console.log(estherAge)


function luckyDigit(num){
    if (num===4){
    return "Congratulation My Gee!"
}else{
    return "Try Again Bro!"
}
}
let myluckyDigit= luckyDigit(2)
console.log(myluckyDigit)


function grade(score){
    if (score >=70){
    return "Grade A";
} else if (score >=60 && score <=69){
    return "Grade B";
}else if (score >=50 && score <=59 ){
    return "Grade C";
}else if (score >=45 && score <=49){
    return "Grade D";
}else{ (score <45)
    return "YOU Failed!!";
}
}
let myGrade= grade(45)
console.log(myGrade)


const minus = (numba) =>{
    return numba-50
}
let result = minus(75)
console.log(result)



let scope= 70;

 if (scope >=70){
    console.log ("Grade A")
} else if (scope >=60 && scope <=69){
    console.log ("Grade B")
}else if (scope >=50 && scope <=59 ){
    console.log ("Grade C")
}else if (scope >=45 && scope <=49){
    console.log ("Grade D")
}else{ (scope <45)
    console.log ("YOU Failed!!")
}



let familyNames= ["Victoria", "Femi", "Bimbo", "Taye", "Kehinde", "Idowu"]
familyNames[0, 1, 3, 4, 5] = "Mum Ayo", "Dad Emma", "Mum Israel", "Mum Goody", "Dad Dom", "Pa Zee"
console.log(familyNames)
familyNames.push("Mary")
console.log(familyNames)
familyNames.unshift("Ayomide")
console.log(familyNames)

console.log(familyNames.slice(1, 4))
// console.log(familyNames.splice(0, 4))
console.log(familyNames.splice(1, 2 , "Pa Zee", "Money"))
console.log(familyNames)

const numbers=[1,2,3,4,5]
const doubledNumbers = numbers.map((num) => num*2)
console.log(doubledNumbers)


const marketList = ["Rice", "Beans", "Maize"]
const addedPrefix = marketList.map((item) => "I will buy:" + item)
console.log(addedPrefix)


let DNA ={
    gender: "XY",
    complexion: "Dark"
}

let offSpring = {
    ...DNA,
    name: "Samuel Oyewole",
    age:30
}

console.log(offSpring)
con