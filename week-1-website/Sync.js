// const fs = require("fs");                            // Node ka "fs" (file system) module laao, files padhne/likhne ke kaam aata hai
// const contents = fs.readFileSync("a.txt", "utf-8");  // a.txt padho aur uska text contents mein rakho
// console.log(contents);                               // jo padha wo print karo: "hi i am laxmikant"


const fs = require('fs')
const content = fs.readFileSync("a.txt",'utf-8')
console.log(content)

// readFileSync: Sync ka matlab hai ki JS file poori padhne tak ruk ke wait karta hai, phir agli line pe jaata hai.
// "a.txt": kaun si file padhni hai.
// "utf-8": file ko normal text ki tarah padho. Ye na likho toh text ki jagah ajeeb bytes aayenge (<Buffer 68 69 ...>).