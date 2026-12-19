// A Promise represents the eventual completion (or failure) of an async operation and its resulting value.

function setTimeoutPromisified(ms) {  // ms - mili seconds
    return new Promise(resolve => setTimeout(resolve, ms));
}

function callback1() {                // naam callback1, taaki neeche wale "callback" se clash na ho
    console.log("3 seconds have passed");
}

setTimeoutPromisified(3000).then(callback1)


// Pichla version (console.log(p) ke saath), naam alag rakhe taaki upar wale code se clash na ho
function random2(resolve) {     // resolve bhi ek function hai, jo JS khud deta hai
    setTimeout(resolve, 3000);  // 3 sec baad resolve() chalega => promise "fulfilled"
}

let p2 = new Promise(random2);  // p2, kyunki "p" upar pehle se hai (let do baar nahi chalta)
console.log(p2);                // abhi: Promise { <pending> }

// using the eventual value returned by the promise
function callback2() {          // callback2, kyunki "callback" upar pehle se hai
    console.log("promise succeded (version 2)");
}

p2.then(callback2);             // resolve() chalte hi callback2 chalega


// promise 
function random(resolve) {      // resolve is also a function
    setTimeout(resolve, 3000);  // 3 sec baad resolve() chalega => promise "fulfilled"
}

let p = new Promise(random);    // supposed to return u something eventually

// using the eventual value returned by the promise
function callback() {
    console.log("promise succeded");
}

p.then(callback);               // resolve() chalte hi callback chalega



// Promise jo value ke saath resolve hota hai (naam p3 / callback3, taaki upar wale p / callback se clash na ho)
function promiseFn(resolve) {
    let c = 0;
    for (let i = 0; i < 100000000; i++) {   // bada loop, thoda time lagega
        c++;
    }
    resolve("hi there harkirat");            // loop khatam => ye value promise ke andar chali gayi
}

const p3 = new Promise(promiseFn);           // promiseFn turant chalta hai (loop yahin block karta hai)

function callback3(str) {                    // str = jo value resolve() mein di thi
    console.log(str);
}

p3.then(callback3);                          // print: hi there harkirat
