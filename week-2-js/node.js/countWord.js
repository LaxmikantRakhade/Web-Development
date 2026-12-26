const fs = require("fs")

function main(fileName){
    fs.readFile(fileName,"utf-8",function(err,data){
        /// hello world
        let total = 0;
        for (let i = 0; i < data.length; i++){
            if (data[i] === " "){
                total++;
            }
        }
        console.log(total + 1);
    })
}

main(process.argv[2]); // node countWord.js /home/ubuntu/interns/laxmikant/Web-Development/week-2-js/node.js/z.txt
                        // 0 node❌ 1st count word.js❌ 2nd✔️ represents take a 2nd aurgument as a path or location