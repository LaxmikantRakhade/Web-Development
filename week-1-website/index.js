// var age = 20;
// const first_name = 'shrii';
// let is_pass= true;

// console.log(age);
// console.log("first_name");
// console.log(is_pass);

// var age = 20;
// age = 21;
// age = 22;
// console.log(age);

// // //let mein value badal sakte ho, const mein nahi
// // let age = 20;
// // age = 21;        // ✅ chalega, let mein value badal sakte ho

// // const pi = 3.14;
// // pi = 5;          // ❌ Error! const ki value fix hai

// // // Same naam se dobara banana
// // var x = 1;
// // var x = 2;   // ✅ var allow kar deta hai (galti se overwrite ho sakta hai 😬)

// // let y = 1;
// // let y = 2;   // ❌ Error, let bolta hai "ye naam
// //  already use ho chuka hai"

// // // const mein value turant deni padti hai
// // let a;           // ✅ chalega, value baad mein de denge
// // a = 5;

// // const b;         // ❌ Error! const mein value usi line pe deni padti hai
// // const c = 5;     // ✅ sahi



// // array
// let numbers = [1,2,3,4,5];
// console.log(numbers[0]); // 1

// // function 
// function greet(name){
//     return "Hello " + name;
// }
// let message = greet("shrii");
// let message2 = greet("kaddu");
// let message3 = greet("pappu"); 
// console.log(message); // Hello shrii
// console.log(message2); // Hello kaddu
// console.log(message3); // Hello pappu

// function sum(a,b){
//     return 'sum is '+(a+b);
// }
// let result = sum(5,10)
// console.log(result); // sum is 15


// function CanVote(age){
//     if (age>18){
//         return "Yes you can vote";
//     }
//     return "No you cannot vote";
// }
// let vote_result = CanVote(17);
// console.log(vote_result); // No you cannot vote

// let users = ['shrii', 'kaddu', 'pappu'];
// for (let i=0;i<users.length;i++){
//     console.log(users[i]);
// }


// // objects 
// function greet(user){
//     console.log("hello "+user.name+" your age is "+user.age+" and you are "+user.gender);
// }
// let user = {
//     name: 'shrii',
//     age: 20,
//     gender: 'male'
// }
// greet(user); // hello shrii your age is 20

// onject inside array
// let arr=['shrii',29,{
//     name : 'shrii',
//     age : 20,
//     gender : 'male'
// }];
// console.log(arr[2].name); // shrii
// console.log(arr[2].age); // 20
// console.log(arr[2]);

//inside array object insiside object thair is an array
// let arr = ['shrii',29,{
//     name : 'shrii',
//     age : 20,
//     gender : 'male',
//     hobbies : ['coding','gaming','reading']
// }];
// console.log(arr[2].hobbies[0]); // coding
// console.log(arr[2].hobbies[1]); // gaming
// console.log(arr[2].hobbies[2]); // reading  

// Create a function that takes an array of objects as input,
// and returns the users whose age > 18 and are male
function filterUsers(arr) {
    let result = [];                 // khali array banaya

    for (let i = 0; i < arr.length; i++) {
        if (arr[i].age > 18 && arr[i].gender === "male") {
            result.push(arr[i]);         // shart poori hui toh daal do
    }
    }

    return result;
}
//using filter method
// function filterUsers(arr) {
//     return arr.filter(user => user.age > 18 && user.gender === "male");
//     }
const users = [
    { name: "harkirat", age: 21, gender: "male" },
    { name: "priya", age: 21, gender: "female" },
    { name: "raman", age: 11, gender: "male" }
];

console.log(filterUsers(users));
  // Output: [ { name: 'harkirat', age: 21, gender: 'male' } ]
