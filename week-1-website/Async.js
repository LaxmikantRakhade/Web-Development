// Async se connection: ye abhi sync tareeka hai. Iska async version fs.readFile hai, jo file background mein padhta hai, aur tab tak JS aage ka code chala deta hai:
// fs.readFile("a.txt", "utf-8", function (err, data) {  // padhai poori hone pe ye function chalega
//     console.log(data);
// });
// console.log("Ye pehle print hoga");   // file ka wait nahi kiya


// const fs = require('fs')
// function print(error,data){
//     console.log(data)
// }
// fs.readFile('a.txt','utf-8',print)
// fs.readFile('b.txt','utf-8',print)
// console.log("data !.....")



// // best way
// const fs = require('fs')
// function print(error,data){
//     if (error){
//         console.log("found error !...")
//     }
//     else{
//         console.log(data)   
//     }
// }
// fs.readFile('abcf.txt','utf-8',print)
// fs.readFile('b.txt','utf-8',print)
// console.log("data !.....")



// function timeout() {
//     console. log ("Click the button!");
// }
// console.log ("Hi!"); // 1st print
// setTimeout (timeout, 15000);  // setTimeout dont need to import/require its globaly avilable. start time for 15 sec. then go to next and print them till 15 sec after 15 sec it will call to the timeout()and print
// console. log ("Welcome to loupe. ");   // 2nd print


// which one is print first
function timeout() {
    console.log("Click the button!");
}

console.log("Hi!");

setTimeout(timeout, 1000);

console.log("Welcome to loupe.");

let c = 0;
// 3-4s need to complete execution
for (let i = 0; i<10000000000; i++) {
    c = c + 1;
}

console.log("Expensive operation done");

/*
    Option 1 - correct
    Wecome to Loupe.
    Expensive opernation done
    Click the button
    Hi

    Opotion 2 - incorrect
    Hi
    Welcome to Looupe
    Click the button
    Expensive operation done
*/

/*
    Option 1 sahi kyun hai? (step by step)

    1. "Hi!" turant print hua (sync).
    2. setTimeout ne 1 sec ka timer background mein shuru kiya. JS ruka nahi, aage badha.
    3. "Welcome to loupe." turant print hua (sync).
    4. Bhaari for loop shuru hua. Ye kai second leta hai, aur tab tak JS sirf isi mein busy hai.
    5. Beech mein 1 sec poora ho gaya. timeout() callback queue (line) mein aake wait karne laga.
        Lekin JS loop mein busy hai, toh use chala nahi sakta.
    6. Loop khatam hua, "Expensive operation done" print hua.
    7. Ab main code khatam, call stack khali. Event loop ne queue se timeout() uthaya aur chalaya.
        "Click the button!" sabse last mein print hua.

    Seekh: setTimeout(fn, 1000) ka matlab "exactly 1 sec baad" nahi,
    "kam se kam 1 sec baad, jab JS free ho" hai.
    Bhaari sync kaam (bada loop) JS ko block kar deta hai.
*/



