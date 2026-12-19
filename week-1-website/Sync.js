// // const fs = require("fs");                            // Node ka "fs" (file system) module laao, files padhne/likhne ke kaam aata hai
// // const contents = fs.readFileSync("a.txt", "utf-8");  // a.txt padho aur uska text contents mein rakho
// // console.log(contents);                               // jo padha wo print karo: "hi i am laxmikant"

// // we read the content of another file and log/print the content of it 
// const fs = require('fs')
// const content = fs.readFileSync("a.txt",'utf-8')
// console.log(content)

// // readFileSync: Sync ka matlab hai ki JS file poori padhne tak ruk ke wait karta hai, phir agli line pe jaata hai.
// // "a.txt": kaun si file padhni hai.
// // "utf-8": file ko normal text ki tarah padho. Ye na likho toh text ki jagah ajeeb bytes aayenge (<Buffer 68 69 ...>).





// // Async se connection: ye abhi sync tareeka hai. Iska async version fs.readFile hai, jo file background mein padhta hai, aur tab tak JS aage ka code chala deta hai:
// fs.readFile("a.txt", "utf-8", function (err, data) {  // padhai poori hone pe ye function chalega
//     console.log(data);
// });
// console.log("Ye pehle print hoga");   // file ka wait nahi kiya



// // we read the connetent from 2 different foles and log / print it
// let ReqModule = require('fs')
// let content_1 = ReqModule.readFileSync('a.txt','utf-8')
// console.log(content_1)
// let content_2 = ReqModule.readFileSync('b.txt','utf-8')
// console.log(content_2)





//functional aurgument 

function sum(a, b) {
    return a + b;
}

function multiply(a, b) {
    return a * b;
}

function subtract(a, b) {
    return a - b;
}

function divide(a, b) {
return a / b;
}

function doOperation(a, b, op) {
return op(a, b)
}

const ans = doOperation(50,5,divide)
console.log(ans)
