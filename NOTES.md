# 📒 Web Dev Notes (100xDevs Cohort)

> Har topic mein: **kya hai** → **code (comments ke saath)** → **⭐ Interview**.
> Last section mein galtiyan aur terminal commands hain.

## 📑 Index
1. [HTML](#1-html)
2. [CSS](#2-css)
3. [JavaScript Basics](#3-javascript-basics)
4. [Async JavaScript](#4-async-javascript)
5. [File padhna (fs)](#5-file-padhna-fs)
6. [User se input](#6-user-se-input)
7. [Promises aur Async/Await](#7-promises-aur-asyncawait)
8. [Classes](#8-classes)
9. [DOM](#9-dom)
10. [Node.js, ECMAScript aur Runtimes](#10-nodejs-ecmascript-aur-runtimes)
11. [Terminal aur Folder](#11-terminal-aur-folder)
12. [Meri Galtiyan](#12-meri-galtiyan)
13. [Node.js PDF Notes (Runtime, npm, Bun)](#13-nodejs-pdf-notes-runtime-npm-bun)

---

## 1. HTML
**Kya hai:** page ka *structure* (kya dikhega). Practice file: `index.html`

**Metadata:** page ke baare mein jaankari jo page pe nahi dikhti, jaise tab ka title, URL preview, description. Ye sab `<head>` tag mein jaata hai.

```html
<head>                                         <!-- metadata yahan: user ko page pe nahi dikhta -->
    <title>My First Website</title>            <!-- tab pe jo naam dikhta hai -->
    <meta charset="UTF-8" />                   <!-- text encoding -->
    <link rel="stylesheet" href="style.css" /> <!-- CSS file joda -->
</head>
<body> ... </body>                            <!-- page pe jo dikhta hai -->

<h1> ... </h1>          <!-- sabse bada heading, h6 sabse chhota -->
<b> <i> <u>             <!-- bold, italic, underline -->
<br />                  <!-- nayi line -->

<div> ... </div>        <!-- block: poori width, nayi line se shuru -->
<span> ... </span>      <!-- inline: sirf text jitni jagah -->

<a href="https://google.com">google</a>                  <!-- link, same tab -->
<a target="_blank" href="https://google.com">google</a>  <!-- link, naya tab -->

<img width="600" src="photo.jpg" />                 <!-- image -->
<input type="text" placeholder="Enter your name" /> <!-- input box; self-closing, </input> nahi lagta -->
<!-- type, placeholder = attributes (tag ki extra settings) -->
<button>Resume</button>                             <!-- button -->
```

**⭐ Interview**
- **div vs span?** div block hai (poori width, nayi line). span inline hai (sirf content jitni jagah).
- **`target="_blank"` kya karta hai?** link naye tab mein kholta hai.
- **`<head>` vs `<body>`?** head mein metadata (title, CSS link), body mein jo page pe dikhta hai.

---

## 2. CSS
**Kya hai:** page ko *sundar* banana (rang, size, jagah, layout). Practice: `webpage.html` + `webpage.css`

**CSS lagane ke 3 tareeke**
```html
<div style="color: white;">                  <!-- 1. inline: sirf is element pe -->
<style> h1 { font-size: 70px; } </style>      <!-- 2. page ke andar -->
<link rel="stylesheet" href="webpage.css" />  <!-- 3. alag file (best, saaf rehta hai) -->
```

**Selectors: kis element pe style lagana hai**
```css
h1       { color: blue; }   /* tag: saare h1 pe */
.toplink { color: gray; }   /* class: jin pe class="toplink" ho */
#logo    { width: 20px; }   /* id: sirf id="logo" wale ek element pe */
```

**Kaam ki properties**
```css
display: flex;                    /* andar ke elements ek line mein */
justify-content: space-between;   /* unke beech barabar jagah */
padding: 10px;                    /* border ke ANDAR ki jagah */
margin: 10px;                     /* border ke BAHAR ki jagah */
border-radius: 5px;               /* gol kone */
box-shadow: 2px 10px 20px orange; /* parchhai */
cursor: pointer;                  /* mouse pe haath ka icon */
float: right;                     /* right side chipka do (purana tareeka, flex better) */
justify-content: center;          /* flex mein beech mein (purane <center> tag se better) */

padding-block: 20px;              /* top + bottom */
padding-inline: 40px;             /* left + right */
```

**Colors: Hex vs RGB**
```css
color: rgb(255, 0, 0);   /* red, green, blue: har ek 0 se 255 tak */
color: #ff0000;          /* hex: same red. ff = 255, 00 = 0 */
color: red;              /* naam se bhi */
```

**Flexbox vs Float:** `display: flex` divs ko ek ke bagal mein rakhta hai aur align karna aasaan hai. `float` purana tareeka hai, layout bigad deta hai. **Flex hi use karo.**

**⭐ Interview**
- **padding vs margin?** padding andar ki jagah, margin bahar ki.
- **class vs id?** class kai elements pe (`.naam`), id ek page pe ek hi baar (`#naam`).
- **Flexbox kya hai?** `display: flex` se elements ko line mein align karna. `justify-content` horizontal jagah set karta hai.

**Text pe line (strike): `text-decoration`**
```css
.done { text-decoration: line-through; }   /* text ke beech se line. none = line hatao */
```
- JS se: `h1.style.textDecoration = "line-through"` (JS mein `-` nahi, camelCase).
- Use: todo complete hone par use kaatna.

---

## 3. JavaScript Basics
**Kya hai:** page ko *kaam karne wala* banana (logic). Practice: `index.js`

### JS kaisi language hai
**1. Interpreted / JIT (Just-In-Time):** code line by line chalta hai, pehle poora binary nahi banta. Modern JS engine (V8) chalte-chalte code ko compile karta hai, isliye **JIT** kehte hain.
```
JS / Python  → code ──────────────────────→ line by line chalao
C++ / Java   → code → compile (binary) ────→ phir chalao
```

**2. Dynamically typed:** variable ka type baad mein badal sakte ho. Type pehle se batana nahi padta.
```js
let x = 5;        // number
x = "hello";      // ab string, koi error nahi
x = true;         // ab boolean
// C++/Java mein (statically typed): int x = 5; x = "hello"; → ❌ Error
```

**3. Garbage Collector (GC): memory ki automatic safai 🧹**
Variable, array, object memory (RAM) mein jagah lete hain. Jo cheez ab kaam ki nahi, GC usko apne aap hata deta hai.
**Rule:** jis cheez tak koi pahunch nahi sakta (koi reference nahi), wo garbage hai.
```js
let user = { name: "Laxmi" };  // object bana, user uski taraf point kar raha hai
user = null;                   // ab koi point nahi kar raha → GC hata dega

function greet() {
    let msg = "Hello";         // function chalte waqt bana
    console.log(msg);
}
greet();                       // function khatam → msg ki zaroorat nahi → GC saaf karega
```
**Real life:** object = gubbara 🎈, variable = dori. Dori haath mein hai toh gubbara bacha hai. Dori chhodi toh gubbara ud gaya.

| Language | Memory kaun saaf karta hai |
|---|---|
| C / C++ | programmer khud (`free`, `delete`) |
| JS, Java, Python | Garbage Collector apne aap |

**⭐ Interview**
- **JS compiled hai ya interpreted?** Interpreted / JIT compiled.
- **Dynamically typed matlab?** type runtime pe decide hota hai, badal sakta hai.
- **GC ka algorithm?** **Mark and Sweep**: 1) jo cheezein use ho rahi hain (pahunch sakte hain) un pe mark lagao ✅, 2) jin pe mark nahi laga, unhe hata do 🧹.

### Variables: data rakhne ka dabba
```js
var age = 20;          // purana tareeka, avoid karo
let name = "shrii";    // value baad mein badal sakte ho
const pi = 3.14;       // value fix, badal nahi sakte

pi = 5;                // ❌ Error: const nahi badalta
let y = 1; let y = 2;  // ❌ Error: let same naam dobara nahi banne deta
const b;               // ❌ Error: const mein value turant deni padti hai
```

### Data types
```js
"hello"      // string (text)
20           // number
true         // boolean (true/false)
undefined    // variable bana, value nahi di
null         // jaan-boojh ke khali
{ }  [ ]     // object, array (array bhi object hi hai)
```
| Primitive (simple, ek value) | Complex (bahut saari values) |
|---|---|
| number, string, boolean, undefined, null | object, array (aur class se bane objects) |

### Array: ek variable mein bahut saari values
```js
let numbers = [1, 2, 3, 4, 5];
console.log(numbers[0]);       // 1 (index 0 se shuru)
console.log(numbers.length);   // 5
numbers.push(6);               // end mein daalo → [1,2,3,4,5,6]
```

### Object: ek cheez ki saari details (key: value)
```js
let user = { name: 'shrii', age: 20, gender: 'male' };
console.log(user.name);        // shrii

let arr = ['shrii', 29, { name: 'shrii', hobbies: ['coding', 'gaming'] }];
console.log(arr[2].hobbies[0]);  // coding (array → object → array)
```

### Function: code ka tukda jo baar-baar use ho
```js
function greet(name) {          // name = parameter (input)
    return "Hello " + name;     // return = output wapas bhejo, function yahi khatam
}
console.log(greet("shrii"));    // Hello shrii
```

### Arrow function: function likhne ka chhota tareeka
```js
const greet = (name) => "Hello " + name;   // upar wale greet jaisa hi
const add = (a, b) => a + b;               // ek line ho toh return likhna nahi padta
console.log(add(2, 3));                    // 5
```

### If / else: shart ke hisaab se faisla
```js
function canVote(age) {
    if (age >= 18) {               // >= : 18 wala bhi vote kar sake
        return "Yes you can vote";
    }
    return "No you cannot vote";   // if nahi chala toh ye
}
```

### For loop: kaam baar-baar karna
```js
let users = ['shrii', 'kaddu', 'pappu'];
for (let i = 0; i < users.length; i++) {  // shuru; kab tak; har round ke baad
    console.log(users[i]);
}
```

### Practice: 1 se n tak sum
```js
function sum(n) {
    let total = 0;                  // yaha jama hoga
    for (let i = 1; i <= n; i++) {  // <= taaki n bhi jude
        total = total + i;
    }
    return total;                   // ⚠️ loop ke BAHAR, warna pehle round mein ruk jaata
}
console.log(sum(5));                // 15
```

### Practice: age > 18 aur male users nikalo
```js
function filterUsers(arr) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i].age > 18 && arr[i].gender === "male") {  // && = dono shart sach
            result.push(arr[i]);
        }
    }
    return result;
}

// Same kaam filter se (short): shart sach toh rakho, warna hatao
const filtered = arr.filter(user => user.age > 18 && user.gender === "male");
```

**⭐ Interview**
- **var vs let vs const?** var dobara declare ho jaata hai aur block ke bahar bhi milta hai. let/const sirf `{ }` ke andar. const ki value fix.
  ```js
  if (true) {
      var a = 1;
      let b = 2;
  }
  console.log(a);    // 1
  console.log(b);    // ❌ ReferenceError (let block ke bahar nahi milta)
  ```
- **`==` vs `===`?** `==` sirf value dekhta hai, `===` value + type. Hamesha `===` use karo.
  ```js
  "5" == 5     // true  (type badal ke compare)
  "5" === 5    // false (string vs number)
  0 == false   // true  (isliye == risky hai)
  ```
  | Compare | `==` | `===` |
  |---|---|---|
  | `5` aur `5` | true | true |
  | `5` aur `"5"` | true 😬 | false ✅ |
  | `0` aur `false` | true 😬 | false ✅ |
  | `""` aur `0` | true 😬 | false ✅ |
- **`"10" + 20` kya dega?** `"1020"`. String ke saath `+` jodta hai. Fix: `parseInt("10") + 20` = `30`.
- **undefined vs null?** undefined = value di hi nahi. null = jaan-boojh ke khali rakhi.
- **for loop vs filter?** filter chhota hai aur naya array deta hai, original nahi badalta.

---

## 4. Async JavaScript
Practice: `async_index.js`

### Synchronous (Sync)
**Definition:** code **ek ke baad ek** chalta hai. Jab tak ek line ka kaam khatam nahi hota, agli line shuru nahi hoti.

**Real life:** ATM ki line. Aage wala paise nikaal raha hai, jab tak wo hatega nahi, aap kuch nahi kar sakte.

```js
console.log("1");
console.log("2");
console.log("3");
// Output: 1, 2, 3 (hamesha isi order mein)
```
**Problem:** koi line slow ho (jaise 5 sec file padhna), toh poora program 5 sec atak jaata hai.

### Asynchronous (Async)
**Definition:** slow kaam ko **background mein bhej do**, aur uska wait kiye bina aage ka code chalao. Kaam khatam hone pe uska result baad mein sambhal lo.

**Real life:** restaurant mein order diya, token mila. Khana banne tak aap baithke phone chalate ho. Khana ready hone pe aapko bulaya jaata hai.

```js
console.log("Order diya");
setTimeout(() => console.log("Khana ready 🍕"), 2000);  // background mein 2 sec
console.log("Phone chala raha hoon");
// Output:
// Order diya
// Phone chala raha hoon
// Khana ready 🍕   ← 2 sec baad
```

**Kaun se kaam async hote hain?** Jo time lete hain: timer (`setTimeout`), file padhna (`fs.readFile`), internet se data (`fetch`), database.

### I/O bound vs CPU bound
**I/O (Input/Output) heavy kaam:** program ko bahar ki cheez (disk, network, database) se data lana/bhejna padta hai, aur zyada time **wait** mein jaata hai. Examples: file padhna, timer, HTTP request.

| | CPU bound | I/O bound |
|---|---|---|
| Kya rokta hai | CPU ki speed | disk/network ka wait |
| Real life | 3 mile daudna 🏃 (poora time dimaag + pair busy) | paani ubaalna 🫖 (kettle pe rakho, tab tak kuch aur karo) |
| Example | bada `for` loop (1 se 10 lakh ka sum) | `fs.readFile`, `fetch`, `setTimeout` |
| Async se fayda? | nahi, CPU ko kaam karna hi padega | haan, wait ke time JS aur kaam kar leta hai |

```js
// CPU bound
let ans = 0;
for (let i = 1; i <= 1000000; i++) ans = ans + i;   // CPU lagaataar busy

// I/O bound
const fs = require("fs");
const data = fs.readFileSync("a.txt", "utf-8");      // disk ka wait
```

**3 kaam (paani ubaalna, kapde dhona, parcel bhejna) kaise karoge?**
1. **Ek ke baad ek (synchronous):** sabse slow.
2. **Beech-beech mein switch karna (concurrently).**
3. **Teeno shuru karke wait karo, jo pehle khatam ho usko pehle sambhalo** ← JS yahi karta hai (async).
```js
// Sync: a → b → c, ek ke baad ek
const a = fs.readFileSync("a.txt", "utf-8");
const b = fs.readFileSync("b.txt", "utf-8");

// Async: teeno ek saath shuru, jo pehle padhi gayi uska callback pehle
fs.readFile("a.txt", "utf-8", (err, data) => console.log(data));
fs.readFile("b.txt", "utf-8", (err, data) => console.log(data));
```
⭐ **Concurrency ≠ Parallelism:** concurrency = ek insaan kai kaam beech-beech mein sambhale. Parallelism = kai insaan ek saath kaam karein. JS concurrent hai (single-threaded).

### Functional arguments: function ko function mein bhejna
Calculator: `+ - * /` ke liye alag function, aur ek `doOperation` jo batata hai kaunsa chalana hai.
```js
function sum(a, b) { return a + b; }
function multiply(a, b) { return a * b; }

// Approach 1: seedha function bulao
console.log(sum(1, 2));                  // 3

// Approach 2: kya karna hai, wo function argument mein bhejo
function doOperation(a, b, op) {         // op = function (callback)
    return op(a, b);                     // jo function mila, use chalao
}
console.log(doOperation(1, 2, sum));       // 3
console.log(doOperation(1, 2, multiply));  // 2
```
Yahi idea **callback** ka base hai: `fs.readFile("a.txt", "utf-8", afterFileRead)` mein 3 arguments hain: string, string, **function**.

### Single-threaded
**Definition:** JS ke paas ek hi "haath" (thread) hai. Ek time pe ek hi line chala sakta hai.

Isliye async zaroori hai. Agar JS har slow kaam ka khud wait karta, toh website atak jaati (button click bhi kaam nahi karta).

### setTimeout: kuch der baad code chalao
```js
setTimeout(function () {       // 1. kya chalana hai (callback)
    console.log("2 sec baad");
}, 2000);                      // 2. kitni der baad (milliseconds), 1000 ms = 1 sec
```

### setInterval: har kuch der mein code baar-baar chalao
**Definition:** `setTimeout` ek hi baar chalata hai, `setInterval` **har X ms mein baar-baar** chalata rehta hai, jab tak band na karo.
```js
let ctr = 0;
function callback() {
    console.log(ctr);
    ctr = ctr + 1;
}
setInterval(callback, 1000);   // har 1 sec: 0, 1, 2, 3 ... (week-2-js/script.js)
```
- Rokna ho toh: `const id = setInterval(...)` phir `clearInterval(id)`. Terminal mein **Ctrl + C**.
- **Interview point:** `callback` likho, `callback()` nahi. `()` lagaya toh function turant ek baar chal jaata hai aur setInterval ko `undefined` milta hai.

### Callback
**Definition:** ek function jo **doosre function ko input (argument) mein diya jaata hai**, taaki wo baad mein use chala sake ("call back" kare).

**Real life:** doctor ko number dekar bolna "report aaye toh mujhe call kar dena". Aapka number = callback.

```js
function kaamKhatam() {            // ye callback hai
    console.log("done ✅");
}
setTimeout(kaamKhatam, 1000);      // kaamKhatam() nahi, sirf naam diya, setTimeout khud chalayega

// Apna function jo callback leta hai
function calculate(a, b, fn) {     // fn = callback
    return fn(a, b);               // jo function mila, use chalao
}
console.log(calculate(2, 3, (x, y) => x + y));   // 5
console.log(calculate(2, 3, (x, y) => x * y));   // 6
```
⚠️ `setTimeout(kaamKhatam(), 1000)` galat hai: `()` lagaya toh function **abhi** chal jaayega, baad mein nahi.

### Async ke 4 hisse: Call Stack, Web APIs, Callback Queue, Event Loop

**Real life (restaurant):**
| Hissa | Restaurant mein | Kaam |
|---|---|---|
| **Call Stack** | Chef (sirf ek) | jo code abhi chal raha hai. Ek time pe ek hi kaam |
| **Web APIs** | Oven / timer machine | slow kaam (timer, file, fetch) yahan jaata hai, chef free ho jaata hai |
| **Callback Queue** | Ready dishes ki line | jinka slow kaam ho gaya, unke callbacks line mein wait karte hain |
| **Event Loop** | Waiter | dekhta rehta hai: chef free hai? → line se agla callback chef ko do |

**1. Call Stack**
**Definition:** wo jagah jahan JS abhi chal rahe functions ko rakhta hai. Ye ek **stack (thali ka dher)** hai: jo function sabse last mein aaya, wo pehle khatam hota hai (LIFO: Last In, First Out).
```js
function a() { b(); console.log("a done"); }
function b() { console.log("b done"); }
a();
// Stack: [a] → [a, b] → b khatam → [a] → a khatam → []
// Output: b done, a done
```
Bahut gehra function-ke-andar-function (jaise khud ko hi baar-baar bulana) → stack bhar jaata hai → **"Maximum call stack size exceeded"** error.

**2. Web APIs**
**Definition:** browser (ya Node) ki taraf se di gayi extra features, jo **JS ke bahar** chalti hain. Slow kaam inhe de diya jaata hai, taaki call stack free rahe.
- Examples: `setTimeout`, `setInterval`, `fetch` (internet), DOM events (button click), Node mein `fs.readFile`.
- Isliye `setTimeout` ko `require` nahi karna padta. Ye browser/Node ka diya hua hai.

**3. Callback Queue (Task Queue)**
**Definition:** jab Web API ka kaam khatam hota hai (timer poora, file padh li), uska callback seedha nahi chalta. Wo is **line (queue)** mein lagta hai. Queue **FIFO** hai: jo pehle aaya, wo pehle jaayega.

**4. Event Loop**
**Definition:** ek chowkidaar jo lagaataar check karta hai: **call stack khali hai?** Haan → queue se pehla callback uthake stack mein daal do. Nahi → wait.

**Poora flow ek example se:**
```js
console.log("Hi");                              // 1
setTimeout(() => console.log("Timer"), 1000);   // 2
console.log("Bye");                             // 3
```
1. `console.log("Hi")` stack mein gaya → print → bahar. **Output: Hi**
2. `setTimeout` stack mein gaya → timer **Web API** ko diya → stack se bahar (JS ruka nahi).
3. `console.log("Bye")` stack mein → print → bahar. **Output: Bye**
4. 1 sec baad Web API ne callback **Callback Queue** mein daala.
5. **Event Loop**: stack khali hai ✅ → callback stack mein → **Output: Timer**

Final: `Hi, Bye, Timer`

**⭐ Interview**
- **Call stack, callback queue, web APIs aur event loop samjhao.** Upar wala restaurant example + Hi/Bye/Timer flow bolo.
- **Stack LIFO hai, Queue FIFO.**
- **Agar call stack kabhi khali na ho (bada loop)?** Event loop queue se kuch nahi utha paata, timer/click sab atak jaate hain (blocking).

### Event Loop: async andar se kaise chalta hai
**Definition:** wo system jo check karta rehta hai ki main code khatam hua ya nahi, aur khatam hone pe ready callbacks ko ek-ek karke chalata hai.

**Step by step:**
1. JS sync code line by line chalata hai (**Call Stack** mein).
2. `setTimeout` jaisa async kaam mila → wo browser/Node ko de diya, JS aage badh gaya.
3. Timer khatam → callback **Queue** (line) mein wait karta hai.
4. **Event loop** dekhta hai: call stack khali hua? → haan → queue se callback uthake chala do.

```js
console.log("A");                       // 1. turant
setTimeout(() => console.log("B"), 0);  // 2. queue mein gaya
console.log("C");                       // 3. turant
// Output: A, C, B   ← B ko stack khali hone ka wait karna pada
```
**Timer ka time "kam se kam" hota hai, pakka nahi (`Async.js`)**
```js
function timeout() { console.log("Click the button!"); }

console.log("Hi!");
setTimeout(timeout, 1000);                 // 1 sec ka timer
console.log("Welcome to loupe.");

let c = 0;
for (let i = 0; i < 10000000000; i++) {    // bhaari loop, kai second leta hai
    c = c + 1;
}
console.log("Expensive operation done");

// Output:
// Hi!
// Welcome to loupe.
// Expensive operation done
// Click the button!    ← 1 sec kab ka ho gaya, phir bhi loop ke baad aaya
```
**Kyun:** 1 sec baad callback queue mein aa gaya, lekin JS (call stack) loop mein busy tha. Event loop callback ko tabhi chalata hai jab stack **khali** ho. Isliye `setTimeout(fn, 1000)` ka matlab hai "kam se kam 1 sec baad", exactly 1 sec nahi.

⭐ Interview: bhaari sync kaam (bada loop) poore JS ko **block** kar deta hai. Uss dauraan timer, button click, kuch nahi chalta.

- **Loupe** (latentflip.com/loupe): website jahan code daalke call stack, queue aur event loop ko chalte hue dekh sakte ho. Samajhne ke liye best.
- `setTimeout` **global** hai, `require` nahi karna padta. `fs` jaise modules require karne padte hain.

**⭐ Interview**
- **JS single-threaded hai, phir async kaise?** Slow kaam browser/Node sambhalta hai. Kaam hone pe callback queue mein aata hai, aur **event loop** use tab chalata hai jab call stack khali ho jaaye.
- **Callback hell kya hai?** Callback ke andar callback ke andar callback... code daayein khiskta jaata hai aur padhna mushkil ho jaata hai. Iska solution Promise hai.
  ```js
  setTimeout(() => {
      console.log("1");
      setTimeout(() => {
          console.log("2");
          setTimeout(() => {
              console.log("3");   // 😵 pyramid ban gaya
          }, 1000);
      }, 1000);
  }, 1000);
  ```
- **`setTimeout(fn, 0)` turant chalega?** Nahi.
  ```js
  console.log("1");
  setTimeout(() => console.log("2"), 0);
  console.log("3");
  // Output: 1, 3, 2
  ```

---

## 5. File padhna (fs)
**Kya hai:** `fs` (file system) Node ka module hai, files padhne/likhne ke liye. Practice: `Sync.js`

```js
const fs = require('fs');                            // module laao

// Sync: file poori padhne tak JS rukta hai
const content = fs.readFileSync("a.txt", "utf-8");   // utf-8 = normal text
console.log(content);

// Async: background mein padhta hai, JS aage badh jaata hai
fs.readFile("a.txt", "utf-8", function (err, data) { // pehla argument hamesha error
    if (err) return console.log("Error:", err);      // file nahi mili toh
    console.log(data);
});
console.log("Ye pehle print hoga");
```
- `"utf-8"` na likho toh text ki jagah `<Buffer 68 69 ...>` aata hai.
- File na mile toh `err` mein error aata hai aur `data` = `undefined`. Isliye hamesha `err` check karo.

**Ek callback, do files (`Async.js`)**
```js
function print(err, data) {             // dono readFile yahi callback use karte hain
    if (err) console.log("found error !...");
    else console.log(data);
}
fs.readFile('a.txt', 'utf-8', print);   // print() nahi, sirf naam do
fs.readFile('b.txt', 'utf-8', print);
console.log("data !.....");             // ye sabse pehle print hoga
```
Kaunsi file pehle padhi jaayegi, ye fix nahi hota. Jo pehle khatam ho, uska callback pehle chalta hai.

**⭐ Interview**
- **readFileSync vs readFile?** Sync rukta hai, readFile async hai aur callback se result deta hai. Server pe async use karo, warna sab users ruk jaate hain.
- **Callback mein `(err, data)` kyun?** Node ka rule hai ki pehla argument error hota hai (error-first callback).

---

## 6. User se input
```js
// Browser mein
let n = prompt("Number daalo");   // string milta hai

// Node (terminal) mein
const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,          // keyboard se
    output: process.stdout         // terminal pe
});
rl.question("Number daalo: ", function (n) {  // Enter dabane ke baad chalega (async)
    console.log(parseInt(n) * 2);             // input string hota hai, number banao
    rl.close();
});
```

---

## 7. Promises aur Async/Await
**Definition:** Promise ek **object** hai jo kisi async kaam ke **future result** ko represent karta hai. Abhi result nahi hai, lekin "waada" hai ki baad mein ya toh result milega ya error.

**Real life:** online khana order kiya. Order ID mili (promise). Ab do hi cheezein hongi: khana aayega (resolve) ya order cancel hoga (reject).

| State | Matlab | Kab |
|---|---|---|
| pending | kaam chal raha hai | shuru mein |
| fulfilled (resolved) | kaam ho gaya ✅ | `resolve()` call hua |
| rejected | kaam fail ❌ | `reject()` call hua |

Ek baar resolve ya reject ho gaya, toh state **dobara nahi badalti**.

**Kaise kaam karta hai:**
1. `new Promise(...)` banate ho, andar ek function dete ho jisko JS `resolve` aur `reject` deta hai.
2. Kaam safal → `resolve(value)` bulao. Fail → `reject(error)` bulao.
3. Bahar `.then()` se success wali value lo, `.catch()` se error.

```js
let order = new Promise(function (resolve, reject) {
    let khanaReady = true;
    setTimeout(function () {
        if (khanaReady) resolve("Khana aa gaya 🍕");   // success → .then()
        else reject("Order cancel ❌");                 // fail → .catch()
    }, 2000);
});

order
    .then(msg => console.log(msg))     // resolve wali value yaha
    .catch(err => console.log(err));   // reject wali value yaha

console.log("Order kar diya");         // ye pehle print hoga
// Output: Order kar diya → (2 sec) → Khana aa gaya 🍕
```

**Promise se callback hell ka solution (chaining):** har `.then()` ka return agle `.then()` ko milta hai, toh code seedha neeche chalta hai, pyramid nahi banta.
```js
function wait(ms) {                                    // promise lautane wala function
    return new Promise(resolve => setTimeout(resolve, ms));
}

wait(1000)
    .then(() => { console.log("1"); return wait(1000); })  // 1 sec baad 1
    .then(() => { console.log("2"); return wait(1000); })  // phir 2
    .then(() => console.log("3"));                         // phir 3
```

> 💡 Promise **use** karna aasaan hai (`.then`). Apna promise **banana** mushkil part hai.

### setTimeoutPromisified: callback wale function ko promise wala banana
```js
function setTimeoutPromisified(ms) {
    return new Promise(resolve => setTimeout(resolve, ms)); // ms baad resolve() chalega
}
setTimeoutPromisified(3000).then(() => console.log("3 seconds have passed"));
```
"Promisify" = callback wale function ko aisa banana ki wo promise lautaaye.

### Promise ke andar kya hota hai (step by step)
```js
function random(resolve) {      // JS khud is function ko resolve deta hai
    setTimeout(resolve, 3000);  // 3 sec baad resolve() => promise fulfilled
}
let p = new Promise(random);    // random TURANT (sync) chalta hai
console.log(p);                 // Promise { <pending> }
p.then(() => console.log("promise succeded")); // resolve() ke baad chalega
```
Output: `Promise { <pending> }` turant, phir 3 sec baad `promise succeded`.
1. `new Promise(random)` → JS `random` ko turant call karta hai aur usko `resolve` (aur `reject`) function deta hai.
2. Jab tak `resolve()` nahi chala, promise **pending** hai.
3. `resolve()` chala → promise **fulfilled** → `.then()` wala function chalta hai.

⭐ **Interview:** `new Promise(fn)` ke andar wala `fn` (executor) **sync** chalta hai, sirf `.then` wala part baad mein (async) chalta hai.

### resolve() mein value bhejna
```js
function promiseFn(resolve) {
    let c = 0;
    for (let i = 0; i < 100000000; i++) c++;  // bhaari sync kaam, JS yahin ruka rehta hai
    resolve("hi there harkirat");             // ye value promise mein store ho gayi
}
const p3 = new Promise(promiseFn);            // promiseFn turant chalta hai
p3.then(str => console.log(str));             // str = resolve wali value
```
Output: `hi there harkirat`
- `resolve(value)` mein jo do, wahi `.then(fn)` wale `fn` ko argument ban ke milta hai.
- ⚠️ Promise mein lapetne se sync code async nahi ban jaata. Upar wala loop phir bhi JS ko block karega, kyunki executor sync chalta hai.

⭐ **Interview:** `resolve("x")` → `.then(v => ...)` mein `v = "x"`. `reject(err)` → `.catch(e => ...)` mein `e = err`.

### Callback hell: ek sawaal, 4 solutions
**Q:** 1 sec baad `hi`, uske 3 sec baad `hello`, uske 5 sec baad `hello there`.

**1. Callback hell (pyramid 😵)**
```js
setTimeout(function () {
    console.log("hi");
    setTimeout(function () {
        console.log("hello");
        setTimeout(function () {
            console.log("hello there");
        }, 5000);
    }, 3000);
}, 1000);
```

**2. Named functions (hell nahi, par flow samajhne ke liye upar-neeche jaana padta hai)**
```js
function step3Done() { console.log("hello there"); }
function step2Done() { console.log("hello"); setTimeout(step3Done, 5000); }
function step1Done() { console.log("hi"); setTimeout(step2Done, 3000); }
setTimeout(step1Done, 1000);
```

**3. Promise chaining (seedhi line ✅)**
```js
setTimeoutPromisified(1000)
    .then(function () {
        console.log("hi");
        return setTimeoutPromisified(3000);   // ⚠️ return zaroori, warna agla .then wait nahi karega
    })
    .then(function () {
        console.log("hello");
        return setTimeoutPromisified(5000);
    })
    .then(function () {
        console.log("hello there");
    });
```
⚠️ Promise ke andar `.then` ke andar `.then` likha (bina return ke) toh wahi **callback hell** wapas aa jaata hai.

**4. Async/await (sabse saaf ✅✅)** ↓

### Async / Await
**Definition:** async code ko **sync jaisa dikhane** ka tareeka. Ye promises ke upar hi bana hai (**syntactic sugar**), `.then()` ki chain nahi likhni padti.
- `async` function ke aage lagao → wo function hamesha promise lautata hai.
- `await` promise ke aage lagao → jab tak promise resolve na ho, **sirf ye function** wahan rukta hai (baaki JS chalta rehta hai).

```js
async function solve() {
    await setTimeoutPromisified(1000);  // 1 sec ruko
    console.log("hi");
    await setTimeoutPromisified(3000);  // 3 sec ruko
    console.log("hello");
    await setTimeoutPromisified(5000);  // 5 sec ruko
    console.log("hello there");
}
solve();
console.log("ye sabse pehle");          // solve wait kar raha hai, baaki code nahi rukta
```
**Dhyan rakho:**
1. `await` sirf `async` function ke andar chalta hai.
2. Normal `require` wali file (CommonJS) mein **top-level await** (function ke bahar) nahi chalta.
3. Error pakadne ke liye `try / catch`:
```js
async function main() {
    try {
        const data = await readFilePromisified("a.txt");  // reject hua toh catch mein
        console.log(data);
    } catch (err) {
        console.log("Error:", err);
    }
}
```

### Apna async function banana: cleanFile
**Q:** file padho → aage-peeche ke space hatao (`trim`) → wapas file mein likho.

**1. Callback approach**
```js
const fs = require("fs");
function cleanFile(filePath, cb) {
    fs.readFile(filePath, "utf-8", function (err, data) {
        data = data.trim();                          // extra space hatao
        fs.writeFile(filePath, data, function () {   // wapas likho
            cb();                                    // kaam khatam, batao
        });
    });
}
cleanFile("a.txt", function () { console.log("file has been cleaned"); });
```

**2. Promisified approach**
```js
function cleanFile(filePath) {
    return new Promise(function (resolve) {          // promise lautao
        fs.readFile(filePath, "utf-8", function (err, data) {
            data = data.trim();
            fs.writeFile(filePath, data, function () {
                resolve();                           // cb() ki jagah resolve()
            });
        });
    });
}
async function main() {
    await cleanFile("a.txt");
    console.log("Done cleaning file");
}
main();
```

### Error handling: err-first callback vs reject
```js
// Callback: pehla argument error (err-first)
fs.readFile("a.txt", "utf-8", function (err, data) {
    if (err) console.log("Error while reading file");
    else console.log(data);
});

// Promise: error reject() se bhejo, .catch() mein pakdo
function readFilePromisified(filePath) {
    return new Promise(function (resolve, reject) {
        fs.readFile(filePath, "utf-8", function (err, data) {
            if (err) reject("Error while reading file");  // fail → .catch()
            else resolve(data);                           // success → .then()
        });
    });
}
readFilePromisified("a.txt")
    .then(data => console.log(data))
    .catch(err => console.log("Error: " + err));
```

**⭐ Interview**
- **Promise ki states?** pending, fulfilled, rejected.
- **`.then()` vs `.catch()`?** then success pe, catch error pe. Dono mein se ek hi chalta hai.
- **Promise kyun, callback kyun nahi?** Callback ke andar callback ke andar callback = **callback hell** (padhna mushkil). Promise se `.then()` ki seedhi chain banti hai.
- **Async/await kya hai?** Promises ke upar syntactic sugar. Code sync jaisa dikhta hai, chalta async hai.
- **`await` poore program ko rokta hai?** Nahi, sirf us `async` function ko. Baaki code aur event loop chalte rehte hain.
- **async function kya return karta hai?** Hamesha ek **Promise**.
  ```js
  async function f() { return 5; }
  console.log(f());               // Promise { 5 }
  f().then(v => console.log(v));  // 5
  ```
- **Callback mein error kaise, promise mein kaise?** Callback: err-first `(err, data)`. Promise: `reject()` + `.catch()`. Async/await: `try/catch`.

---

## 8. Classes
**Definition:** Class ek **blueprint (saancha)** hai jisse same type ke bahut saare objects banaye ja sakte hain. Class mein **data (properties)** aur us data pe kaam karne wale **functions (methods)** ek saath rehte hain.

**Real life:** "Rectangle" ek design hai. Usse banaye gaye har asli rectangle (2x4 black, 3x5 red) ko **object / instance** kehte hain.

**Kyun?** Normal function mein object alag aur function alag hota hai (`Area(rect)`). Class mein data aur kaam ek jagah, aur `new` se jitne chaho utne object bana lo.

```js
class Rectangle {
    constructor(width, height, color) {   // new Rectangle(...) karte hi ye chalta hai
        this.width = width;                // this = jo naya object ban raha hai
        this.height = height;
        this.color = color;
    }
    area() {                               // method: object ka apna function
        return this.width * this.height;   // this se usi object ka data
    }
    paint() {
        console.log(`Painting with color ${this.color}`);
    }
}

const rect = new Rectangle(2, 4, "black"); // object bana: {width:2, height:4, color:"black"}
console.log(rect.area());                  // 8
rect.paint();                              // Painting with color black

const rect2 = new Rectangle(3, 5, "red");  // same class, naya object
console.log(rect2.area());                 // 15
```

**Kaise kaam karta hai (step by step):**
1. `new Rectangle(2, 4, "black")` → JS ek khali object banata hai.
2. `constructor` chalta hai, `this` us khali object ko point karta hai, values set hoti hain.
3. Object `rect` mein aa jaata hai.
4. `rect.area()` → method ke andar `this` = `rect`, toh `2 * 4 = 8`.

**Technical terms (code ki har cheez ka asli naam):**
| Code | Technical naam | Matlab |
|---|---|---|
| `class Rectangle {}` | **Class declaration** | nayi class define karna |
| `Rectangle` (capital R) | **PascalCase** naming convention | class ka naam capital se, taaki variable/function (camelCase: `rect`, `area`) se alag dikhe |
| `constructor(...)` | **Constructor** | `new` pe auto chalne wala special method, object **initialize** karta hai |
| `width, height, color` | **Parameters** | constructor ke input |
| `this.width` | **Property / instance property / field** | object ke andar ka data |
| `this` | **`this` keyword** | current object (instance) ka reference |
| `area()`, `paint()` | **Methods** (prototype methods) | class ke andar ke functions, `function` keyword nahi lagta |
| `return` | **Return statement** | value wapas bhejna |
| `new` | **`new` operator** | class se object banana = **instantiation** |
| `rect` | **Instance / object** | class se bani asli cheez |
| `2, 4, "black"` | **Arguments** | parameters ko di gayi asli values |
| `rect.area()` | **Method call / invocation**, `.` = **dot notation** | object ka method chalana |
| `` `...${x}` `` | **Template literal** + **interpolation** | string ke andar variable |

**Object literal vs Class se bana object** (dono key-value pair hi hain):
```js
const a = { width: 3, height: 2 };          // object literal: haath se banaya
class Rectangle { constructor(w, h) { this.width = w; this.height = h; } area() { return this.width * this.height; } }
const r = new Rectangle(2, 4);              // class se banaya

console.log(a);                             // { width: 3, height: 2 }
console.log(r);                             // Rectangle { width: 2, height: 4 }  ← aage class ka naam
console.log(typeof a, typeof r);            // object object
console.log(r instanceof Rectangle);        // true (a ke liye false)
```
| | Object literal `{}` | Class + `new` |
|---|---|---|
| Kaise bana | haath se likha | `new` se, constructor ne bhara |
| Naye object | har baar poora dobara likho | `new Rectangle(3, 5)` ek line |
| Function | alag likha (`Area(rect)`) | andar method (`rect.area()`) |
| Same structure ki guarantee | nahi, key ki spelling galat ho sakti hai | haan, constructor hamesha same keys banata hai |
| Methods | har object mein copy (agar andar likho) | ek hi copy **prototype** pe, sab objects share karte hain |

**Key concepts (6):**
1. **Class declaration:** `class` keyword. Andar properties (data) aur methods (functions).
2. **Constructor:** `new` pe chalta hai, properties initialize karta hai.
3. **Methods:** class ke functions, har instance use kar sakta hai.
4. **Inheritance:** ek class doosri class ki properties/methods le sakti hai (`extends`).
5. **Static methods:** class pe call hote hain, object pe nahi.
6. **Getters / Setters:** property padhne/badalne ka tareeka khud decide karo.

### Inheritance: code repeat mat karo
`Rectangle` aur `Circle` dono mein `color` aur `paint()` same hain. Ye common cheezein ek **base (parent) class** `Shape` mein daalo, baaki class usse `extends` karein.
```js
class Shape {                                  // base / parent class
    constructor(color) {
        this.color = color;
    }
    paint() {
        console.log(`Painting with color ${this.color}`);
    }
    area() {                                   // har shape ko apna area() banana hi padega
        throw new Error('The area method must be implemented in the subclass');
    }
    getDescription() {
        return `A shape with color ${this.color}`;
    }
}

class Rectangle extends Shape {                // Shape ki saari cheezein mil gayi
    constructor(width, height, color) {
        super(color);                          // parent ka constructor → this.color set
        this.width = width;                    // ⚠️ super() pehle, this baad mein
        this.height = height;
    }
    area() {                                   // parent ka area() override kiya
        return this.width * this.height;
    }
}

class Circle extends Shape {
    constructor(radius, color) {
        super(color);
        this.radius = radius;
    }
    area() {
        return Math.PI * this.radius * this.radius;
    }
    getDescription() {
        return `A circle with radius ${this.radius} and color ${this.color}`;
    }
}

const c = new Circle(2, "red");
console.log(c.area());            // 12.566...
c.paint();                        // Painting with color red  ← Shape se aaya
console.log(c.getDescription());  // A circle with radius 2 and color red
```
- **Parent / base / super class:** `Shape`. **Child / sub class:** `Rectangle`, `Circle`.
- **`super(color)`:** parent ka constructor bulata hai. Child constructor mein `this` use karne se **pehle** zaroori, warna `ReferenceError`.
- **Method overriding:** child ne parent wala method (`area`) apne hisaab se dobara likha. Child wala chalega.

### Getters / Setters
```js
class Person {
    constructor(name) { this._name = name; }
    get name() { return this._name.toUpperCase(); }   // padhne pe chalta hai
    set name(v) { if (v) this._name = v; }            // value dene pe chalta hai (khali naam nahi)
}
const p = new Person("laxmi");
console.log(p.name);   // LAXMI  (() nahi lagta, property jaisa)
p.name = "";           // setter ne mana kar diya
console.log(p.name);   // LAXMI
```

### Built-in classes: pehle se bani hui
```js
const now = new Date();               // abhi ki date + time
console.log(now.toISOString());       // 2026-12-18T08:43:00.000Z jaisa format

const map = new Map();                // key-value store
map.set('name', 'Alice');             // daalo
map.set('age', 30);
console.log(map.get('name'));         // Alice
console.log(map.size);                // 2

const p2 = new Promise(resolve => resolve("done"));  // Promise bhi ek class hai
```
**Map ke methods (students ke marks):**
```js
const marks = new Map();               // khali Map
marks.set("Laxmi", 90);                // set(key, value): daalo
marks.set("Rahul", 75);
marks.set("Priya", 88);

marks.get("Laxmi");                    // 90    get: value nikalo
marks.has("Rahul");                    // true  has: key hai ya nahi
marks.size;                            // 3     size: kitne items (() nahi lagta)
marks.set("Rahul", 80);                // same key dobara → value update
marks.delete("Priya");                 // delete: hatao
// marks.clear();                      // clear: sab hatao

for (const [name, mark] of marks) {    // loop: har [key, value] pair
    console.log(name, mark);           // Laxmi 90, Rahul 80
}
console.log(marks);                    // Map(2) { 'Laxmi' => 90, 'Rahul' => 80 }
```

**Practice: har word kitni baar aaya (interview fav)**
```js
const words = ["apple", "mango", "apple", "kiwi", "apple", "mango"];
const count = new Map();
for (const w of words) {
    count.set(w, (count.get(w) || 0) + 1);  // pehli baar undefined → 0, phir +1
}
console.log(count);  // Map(3) { 'apple' => 3, 'mango' => 2, 'kiwi' => 1 }
```

**Map vs Object:**
| | Object `{}` | Map |
|---|---|---|
| Key ka type | sirf string (number bhi string ban jaata hai) | kuch bhi: number, boolean, object |
| Size | `Object.keys(obj).length` | `map.size` |
| Order | pakka nahi | jis order mein daala, wahi |
| Loop | `for...in` / `Object.keys` | seedha `for...of` |
```js
const obj = {}; obj[1] = "one";
console.log(Object.keys(obj));   // [ '1' ]  ← number string ban gaya
const m = new Map(); m.set(1, "one");
console.log(m.get(1));           // one      ← number hi rahi
```

**⭐ Interview**
- **Class vs Object?** Class = blueprint, Object = us blueprint se bani asli cheez (instance).
- **`constructor` kya hai?** Special method jo `new` lagate hi apne aap chalta hai, object ki starting values set karta hai. Ek class mein ek hi constructor.
- **`this` kya hai?** Jis object pe method call hua, wahi object.
- **`new` na lagao toh?** `Rectangle(2,4)` → `TypeError: Class constructor Rectangle cannot be invoked without 'new'`.
- **Inheritance kyun?** code reuse. Common cheezein parent mein, alag cheezein child mein.
- **`super` kya karta hai?** parent ka constructor (ya `super.method()` se parent ka method) bulata hai.
- **Method overriding?** child class parent ka method dobara likhe, toh child wala chalta hai.
```js
class Square extends Rectangle {          // Rectangle ki saari cheezein mil gayi
    constructor(side, color) {
        super(side, side, color);          // super = parent ka constructor bulao
    }
}
console.log(new Square(3, "blue").area()); // 9 (area() Rectangle se aaya)
```
- **`static` method**: object pe nahi, class pe call hota hai: `class MathX { static add(a,b){ return a+b } }` → `MathX.add(1,2)` = 3.

---

## 9. DOM
**Definition:** DOM = JS ke through HTML page ko padhna aur badalna (text badlo, element hatao, naya jodo).

### Element dhoondhna
```js
document.querySelector("h3")          // pehla h3 (sirf ek element)
document.querySelectorAll("h3")[2]    // saare h3 ki list, [2] = teesra
document.querySelector("#todo2")      // # = id
document.querySelector(".todo1")      // . = class
document.getElementById("todo-1")     // id se seedha (# nahi lagta)
```

### Text badalna
```js
element.innerHTML = ctr;              // HTML capital! innerHtml likha toh kuch nahi badlega
```

### Element delete karna (week-2-js/index.html)
```html
<button onclick="deleteTodo(1)">delete</button>   <!-- click pe deleteTodo(1) chalega -->
```
```js
function deleteTodo(index) {
    const element = document.getElementById("todo-" + index); // "todo-1" wala div
    element.parentNode.removeChild(element);                  // parent se bolo: is bachche ko hatao
}
```
- `removeChild` hamesha **parent** pe chalta hai, element khud pe nahi.
- Doosra tareeka, bina id ke: `const el = document.querySelector("h2"); el.parentNode.removeChild(el);` → har click pe pehla h2 hatega (Todo 1, phir 2, phir 3). Saare h2 khatam hone ke baad click karo toh `el` null hoga aur error aayega.
- `element.getElementById` nahi hota. `getElementById` sirf `document` pe hai.
- **Interview point:** onclick wala naam aur function ka naam bilkul same hona chahiye (`deleteTodo` ≠ `DeleteTodo`).

### Naya element add karna (createElement + appendChild)
```js
const divEl = document.createElement("div");      // naya khali div banao (abhi page pe nahi hai)
divEl.innerHTML = "hi there";                     // usme text daalo
document.querySelector("body").appendChild(divEl); // parent (body) ke end mein jodo, ab dikhega
```
- `createElement` sirf banata hai. Jab tak `appendChild` nahi karoge, page pe nahi dikhega.

### Complex element: element ke andar element
```js
const div = document.createElement("div");
const h1 = document.createElement("h1");
h1.innerHTML = "random text";
div.appendChild(h1);                               // pehle h1 ko div ke andar daalo
document.querySelector("body").appendChild(div);   // phir div ko page pe jodo
```
- `div.innerHTML = "<h1>..</h1>"` se bhi hota hai, par bade HTML mein string likhna mushkil hai aur galti jaldi hoti hai.
- User ka likha text `textContent` se daalo, `innerHTML` se nahi. `innerHTML` us text ko HTML samajh kar chala sakta hai (XSS attack).

### State, Component, Render (React ki neev)
- **State:** app ka data jo badalta hai. Jaise `todos` array.
- **Component:** ek function jo batata hai ki data screen pe kaisa dikhega.
- **Render:** state lo, component se elements banao, page pe daalo.

**Real life:** state = restaurant ki order list, component = plate sajane ka tareeka, render = khana table pe lagana.

```js
let todos = [];                                    // STATE
let ctr = 1;

function addTodo() {
    todos.push({ id: ctr++, title: document.querySelector("input").value });
    render();                                      // state badli, toh render bulao
}
function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);        // is id ko chhod kar baaki rakho
    render();
}
function todoComponent(todo) {                     // COMPONENT
    const div = document.createElement("div");
    const h4 = document.createElement("h4");
    const button = document.createElement("button");
    h4.textContent = todo.title;
    button.textContent = "Delete";
    button.onclick = () => deleteTodo(todo.id);
    div.append(h4, button);
    return div;                                    // return bhoole toh undefined milega
}
function render() {                                // RENDER
    const root = document.querySelector("#todos"); // HTML mein <div id="todos"></div> chahiye
    root.innerHTML = "";                           // purani list saaf, warna todos double dikhenge
    todos.forEach(t => root.appendChild(todoComponent(t)));
}
```
- Yaad rakho: add/delete mein **sirf state badlo aur `render()` bulao**. DOM ka kaam render karega.
- `splice(0, 1)` pehla todo hatata hai, `splice(todos.length - 1, 1)` aakhri.
- PDF ke Add TODO code mein `ctr` 2 se shuru hai aur badhta nahi, isliye har naye todo ki id 2 hogi. Upar wale code mein `ctr++` se ye theek hai.
- **⭐ Interview: Virtual DOM kya hai?** Har baar poori list mita kar banana slow hai. React memory mein DOM ki copy rakhta hai, purani aur nayi copy compare karta hai (diffing), aur sirf badla hua hissa page pe update karta hai. Is process ko **reconciliation** kehte hain.
- 📄 Poore notes: `notes/3.2 DOM Part 2.pdf`

### setAttribute + index se delete (week-2-js/comlexDOM.html)
`element.setAttribute("naam", "value")` = element pe HTML attribute lagana.
```js
button.setAttribute("onclick", "deleteTodoAt(" + index + ")");
// index 2 ho toh banega: <button onclick="deleteTodoAt(2)">

function deleteTodoAt(index) {
    todos.splice(index, 1);   // index wali jagah se 1 item hatao
    render();                 // sab buttons ko naye index mil jaate hain
}
```
- Value **string** honi chahiye. Quotes bhoole (`deleteTodoAt(index)`) toh function button bante hi chal jaayega.
- Delete ke baad index badal jaate hain, par `render()` list dobara banata hai isliye har button ka index sahi rehta hai.

### Reconciliation: React page ko kaise update karta hai
**Real life:** ghar mein sirf bulb kharab hai toh bulb badlo, poora ghar dobara mat banao.

1. **State badli:** jaise naya todo add hua.
2. **Render:** React component chala kar naya Virtual DOM (JS objects ka tree) banata hai.
3. **Diffing:** purane aur naye tree ko compare karta hai.
4. **Commit:** sirf badla hua hissa real DOM mein update karta hai.

**Diffing ke rules**
- Element ka type badla (`div` se `span`): purana hissa hatao, naya banao. Uske andar ki state bhi chali jaati hai.
- Type same hai: element wahi rakho, sirf badle hue attributes/text update karo.
- List mein `key` se pata chalta hai ki kaun sa item kaun sa hai.

```jsx
{todos.map(t => <Todo key={t.id} title={t.title} />)}   // key = unique id
```
- ⚠️ List ka order badalta hai ya beech se delete hota hai toh index ko `key` mat banao, state galat item pe ja sakti hai.
- **⭐ Interview: Reconciliation kya hai?** Purane aur naye Virtual DOM ko compare karke real DOM mein kam se kam changes karne ka process. **Diffing** compare karne wala step hai, **Fiber** React ka engine hai jo ye kaam karta hai (React 16 se).

---

## 10. Node.js, ECMAScript aur Runtimes

### ECMAScript: JS ki rulebook
**ECMAScript (ES)** ek **specification** hai, yaani kagaz pe likhe rules: JS ka syntax kya hoga, `let`, arrow function, `Promise`, class kaise kaam karenge. Ye khud koi code nahi chalata.
- Real-life example: **cricket ki rulebook** (ECMAScript) vs **asli match** (Chrome / Node). Rulebook se khel nahi hota, stadium chahiye.
- Versions: **ES6 / ES2015** sabse bada update tha (`let/const`, arrow function, class, Promise, template string). Ab har saal naya version aata hai (ES2016, ES2017...).
- **JavaScript** = ECMAScript ke rules ka sabse famous implementation.

### JS Engine: code ko chalane wali machine
Engine JS code padhta hai, machine code mein badalta hai (JIT) aur chalata hai.
| Engine | Kahan use hota hai | Kis language mein bana |
|---|---|---|
| **V8** | Chrome, Node.js, Deno | C++ |
| **SpiderMonkey** | Firefox | C++ / Rust |
| **JavaScriptCore** | Safari, **Bun** | C++ |

### Runtime: Engine + extra powers
**Runtime = JS Engine + extra APIs + Event Loop.** Engine sirf pure JS samajhta hai (variables, loops, Promise). `setTimeout`, `fs`, `document` engine mein nahi hote, ye runtime deta hai.

| | Browser (Chrome/Safari) | Node.js | Bun |
|---|---|---|---|
| Engine | V8 / JavaScriptCore | V8 | JavaScriptCore |
| Kis language mein bana | C++ | C++ | **Zig** |
| Extra APIs | `document`, `window`, `alert`, `localStorage` | `fs`, `http`, `process`, `require` | Node wale + apne fast tools |
| Kaam | page ko interactive banana | server, CLI tools, backend | Node jaisa, par fast (Node ka competitor) |

```js
console.log("hi there");         // har jagah chalega: ye ECMAScript + console sab runtimes dete hain
const fs = require("fs");        // sirf Node / Bun mein. Browser mein: ReferenceError: require is not defined
document.querySelector("h1");    // sirf browser mein. Node mein: ReferenceError: document is not defined
```

### Node.js
- 2009 mein **Ryan Dahl** ne banaya. Chrome ka **V8 engine** browser se nikaal ke computer pe chalaya, upar se `fs`, `http` jaise modules jod diye.
- Isse pehle JS sirf browser mein chalta tha. Node ke baad JS se **backend / server** bhi banne laga.
- Chalana: `node index.js`

### Bun
- Naya JS runtime (2022), **Zig** language mein bana, engine **JavaScriptCore** (Safari wala).
- Node ka competitor: zyada fast start, aur ek hi tool mein package manager (`bun install`), test runner, bundler, TypeScript seedha chalta hai.
- Chalana: `bun index.js`

### npm aur package (week-2-js/node.js)
```
npm init -y          // package.json banao (project ka "id card": naam, version, dependencies)
npm install chalk    // bahar ka package download karo, node_modules/ mein aata hai
```
- `package.json` → kaunse packages chahiye, list. `package-lock.json` → exact version lock. `node_modules/` → asli downloaded code (GitHub pe push mat karo, `npm install` se wapas aa jaata hai).

- **⭐ Interview: JavaScript aur ECMAScript mein farak?** ECMAScript = rules (specification), JavaScript = un rules ka implementation (engine + runtime mein chalta hai).
- **⭐ Interview: Node.js kya hai?** Node.js ek **JavaScript runtime** hai jo **V8 engine** pe bana hai, browser ke bahar (server pe) JS chalane deta hai. Ye language ya framework nahi hai.
- **⭐ Interview: Engine aur Runtime mein farak?** Engine (V8) sirf JS code chalata hai. Runtime = engine + APIs (`fs`, `setTimeout`, `document`) + event loop.
- **⭐ Interview: Browser JS aur Node JS mein farak?** Browser mein `document`, `window` hai par file system access nahi. Node mein `fs`, `process` hai par `document` nahi.

### Node.js project setup, npm, Bun (PDF notes: 4.1 nodejs-bun-js-runtimes)
**Runtime:** wo environment jahan JS code chalta hai (server, browser, chhoti device). **V8** Google ka JS engine hai, Chrome aur Node dono mein. Mozilla ka engine **SpiderMonkey**, Safari ka **JavaScriptCore** hai.

**Node install ke tareeke:** source se build, package manager (brew, chocolatey), ya nvm. Windows pe kam se kam git bash lo.

```bash
npm init -y                 # package.json banao (default values ke saath)
node index.js               # file chalao
npm run start               # package.json ke "scripts" wali command chalao
npm install chalk           # external package install (node_modules/ mein aata hai)
```

**package.json ke fields:** `name` (app/library ka naam), `version`, `main` (entrypoint), `scripts` (dev commands), `keywords`, `author`, `license`, `description` (metadata).
```json
"scripts": {
  "start": "node index.js"   // npm run start se ye chalega
}
```

**Internal packages (Node ke saath pehle se):** `fs` (file read/write), `path` (path joins), `http` (server, aage padhenge).
```js
const fs = require('fs');
const path = require('path');
const filePath = path.join(__dirname, 'a.txt');  // Windows aur Linux dono pe sahi path banata hai
fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) console.log(err);
    else console.log(data);
});
```
- `path` kyun: 1) cross-platform join (Windows `\`, Linux `/`), 2) helper functions (`__dirname`), 3) `..` wale path ko saaf karta hai.

**External packages (dusre log banate hain):** `chalk` (colored terminal output), `commander` (CLI banane ke liye). npm pe page aur GitHub repo milta hai.
```js
const chalk = require('chalk');
console.log(chalk.blue('Hello, world!'));
```

**Semantic versioning: `MAJOR.MINOR.PATCH`**
- MAJOR: breaking changes. MINOR: naye features, purane se compatible. PATCH: bug fix.
- `"chalk": "^5.3.0"` → 5.x.x ka latest, par 6.0.0 nahi (5.3.1, 5.4.0 aayenge).
- `"chalk": "5.3.0"` → exact version.
- `"chalk": "latest"` → sabse naya version (breaking bhi aa sakta hai).

**package-lock.json:** `npm install` ke waqt sab dependencies (aur unki dependencies) ke exact versions record karta hai, taaki har machine pe same versions install hon. `node_modules/` ko GitHub pe push mat karo, wo `npm install` se wapas aa jaata hai.

**Aur kaam ki commands aur concepts (mere notes)**
```bash
npx cowsay hi          # package ko bina global install ke ek baar chalao
npm ci                 # package-lock.json se exact install (CI/deploy pe use hota hai)
node --watch index.js  # file save hote hi automatic restart (Node 18.11+)
node --env-file=.env index.js  # .env ki values process.env mein (Node 20.6+)
```
- **`nvm`:** Node ke alag-alag versions install aur switch karne ka tool (`nvm install 20`, `nvm use 20`).
- **CommonJS vs ESM:** `require()` + `module.exports` purana (CommonJS) tareeka hai. `import/export` naya (ESM) hai. `package.json` mein `"type": "module"` lagao to `import` chalega.
- **`node_modules/` ko `.gitignore` mein daalo**, taaki GitHub pe na jaye.
- **`Cannot find module 'x'`:** package install nahi hua (`npm install x`) ya require ka path galat hai (`./` lagana bhool gaye).
- **`process.env`:** environment variables padhne ka tareeka. Secret keys code mein hardcode mat karo, `.env` mein rakho.

**Bun:** Node jaisa JS runtime, par **Zig** mein bana aur **JavaScriptCore** engine use karta hai. Benchmark mein HTTP requests zyada (Bun ~71k, Deno ~38k, Node ~14k per second, PDF ke hisaab se). Install: Linux/Mac pe `curl -fsSL https://bun.sh/install | bash`. Windows pe PowerShell se `irm bun.sh/install.ps1 | iex`.

**Assignments (PDF)**
1. **CLI word counter:** `node index.js /path/file.txt` → "You have 10 words in this file". Library: `commander`.
2. **File-based todo CLI:** add, delete, aur mark-as-done. Data `todos.json` mein store karo.

**⭐ Interview**
- **Node.js kya hai?** V8 pe bana JS runtime, jo JS ko server pe chalata hai.
- **Runtime vs engine?** Engine (V8) JS code chalata hai. Runtime = engine + APIs + event loop.
- **`^` vs `~` vs exact version?** `^5.3.0` minor/patch update leta hai, `5.3.0` exact, `latest` sabse naya.
- **package.json vs package-lock.json?** package.json = kaunse packages chahiye (range ke saath). package-lock.json = exact versions jo install hue.
- **Bun aur Node mein farak?** Dono JS runtime hain. Bun ka engine JavaScriptCore, Node ka V8. Bun ek hi tool mein package manager, test runner, bundler bhi deta hai.

---

### __dirname aur path.join (week-2-js/node.js/index.js)
- `__dirname`: us file ka absolute folder path (jahan `index.js` hai).
- `__dirname + "/index.js"`: string jodna. Kaam karta hai, lekin `..` ko normalize nahi karta aur Windows par `\` separator ke saath galat ho sakta hai.
- `path.join(__dirname, "../../index.js", "/projects", "/index.js")`: safe tareeka. `..` = ek folder upar. Aage ke `/` wale segments bhi relative join hote hain (`path.resolve` se alag).
- `require("path")` Node ke saath aata hai, install nahi karna padta.

⭐ **Interview:** `__dirname` vs `process.cwd()`? `__dirname` = file kahan hai. `process.cwd()` = terminal kahan se chala. `path.join` vs `path.resolve`? `join` segments ko jodta hai, `resolve` absolute path banata hai (absolute segment aaye to wahin se reset).

## 11. Terminal aur Folder
```
pwd                        // abhi kis folder mein ho
ls                         // is folder ki files
cd week-1-website          // andar jao
cd week-1-website/images   // ek saath do folder andar
cd ..                      // ek folder bahar
cd ~/Desktop               // seedha kisi folder pe
node file.js               // JS file chalao
```
**JS file command se chalana (3 steps)**
1. VS Code mein terminal kholo: **Ctrl + `** (backtick, Esc ke neeche wali key)
2. File wale folder mein jao: `cd week-1-website`
3. Chalao: `node Sync.js` (`.js` lagana zaroori nahi, `node Sync` bhi chalega)

**Terminal se file banana aur usme likhna**
```
touch b.txt                  // khali file banao
echo "hello" > b.txt         // > : purana sab mita ke "hello" likho (overwrite)
echo "next line" >> b.txt    // >> : purana rakho, end mein jodo (append)
cat b.txt                    // file mein kya hai, dekho
cat > b.txt                  // kai lines type karo, phir Ctrl + D se save (overwrite)
nano b.txt                   // terminal ke andar editor. Ctrl + O = save, Enter, Ctrl + X = bahar
```
⚠️ `>` aur `>>` mein farak yaad rakho. Galti se `>` lagaya toh file ka purana content chala jaayega.

- **Tab** dabao toh naam apne aap poora ho jaata hai.
- **↑ (up arrow)** dabao toh pichhli command wapas aa jaati hai, baar-baar type nahi karna padta.
- Program atak jaaye (jaise readline input ka wait) toh **Ctrl + C** se band karo.
- **Code Runner ka Run button:** agar kuch lines select karke Run dabaya, toh sirf wahi lines `tempCodeRunnerFile.js` mein copy hokar chalti hain. Poori file chalani hai toh pehle selection hatao (khali jagah pe click karo).
- `//` wali lines comment hain, JS unhe chalata hi nahi. Sirf comment wali lines chalao toh output khali aayega.
- `process.cwd()` = program kis folder se chal raha hai. `__dirname` = file kis folder mein hai.
- VS Code: `.vscode/settings.json` mein `"code-runner.fileDirectoryAsCwd": true` lagaya, taaki Run button file ke folder se chalaye.

---

## 12. Meri Galtiyan
| Galti | Kya hua | Fix |
|---|---|---|
| `consol.log()` | `ReferenceError: consol is not defined` | spelling `console` |
| `console.log(sum)` | function ka code print hua | answer wala variable print karo (`ans`) |
| `"10" + 20` | `"1020"` | `parseInt("10") + 20` |
| loop ke andar `return` | 15 ki jagah 6 aaya | `return` loop ke bahar |
| `readFileSync("a.txt")` | `ENOENT`: file nahi mili | file wale folder se chalao |
| ek file mein do baar `const fs = ...` | `SyntaxError: Identifier 'fs' has already been declared` | ek naam ek hi baar declare karo, purana code comment karo |
| `readFile` callback mein `err` check nahi kiya | file nahi thi toh `undefined` print hua | `if (err) {...} else {...}` lagao |
| `querySelector("h3")[2]` | `TypeError: Cannot set properties of undefined` | `querySelectorAll("h3")[2]` |
| `element.innerHtml = ...` | page pe kuch nahi badla | `innerHTML` (HTML capital) |
| `onclick="deleteTodo(1)"` par function `DeleteTodo` | `ReferenceError: deleteTodo is not defined` | dono naam same rakho |
| `element.getElementById.removeChild(...)` | `TypeError`: getElementById element pe nahi hota | `element.parentNode.removeChild(element)` |
| `removechild(element)` | `TypeError: removechild is not a function` | `removeChild` (C capital) |
| function `deleteElement` banaya par button mein `deleteTodo(1)` | `ReferenceError: deleteTodo is not defined` | naam kuch bhi rakho, par onclick mein wahi naam likho |
| `<button curser:pointer>` / `style="curser:pointer"` | hand cursor nahi aaya | `style="cursor:pointer"` (CSS hamesha style="" ke andar, spelling `cursor`) |
| `placeholder:"..."` aur `<input>...</input>` | hint text nahi dikha | `placeholder="..."` (`=` lagao), `<input>` ka closing tag nahi hota |

---

## 13. Node.js PDF Notes (Runtime, npm, Bun)
Source: `notes/4.1 nodejs-bun-js-runtimes.pdf`

### Node.js kya hai
**Kya hai:** open-source **JS runtime** jo JavaScript ko **server side** (computer pe, browser ke bahar) chalata hai. Ye Chrome ke **V8 engine** pe bana hai.
- Code: https://github.com/nodejs/node

**Runtime:** wo environment jahan JS code chalta hai. Ye server, browser, ya chhoti device (jaise smartwatch) ho sakta hai.

**V8 engine:** Google ka open-source JS engine. Chrome aur Node dono mein use hota hai.

| Browser / Runtime | JS engine |
|---|---|
| Google Chrome, Node.js | **V8** |
| Mozilla Firefox | **SpiderMonkey** |
| Safari, Bun | **JavaScriptCore** |

### Node install ke tareeke
- Source se build karna (GitHub se).
- Package manager use karna: `brew` (Mac), `chocolatey` (Windows).
- **nvm** (Node Version Manager): ek hi machine pe alag-alag Node versions chalane ke liye.
- Ubuntu pe guide: DigitalOcean ka "How to install Node.js on Ubuntu 22.04".
- Windows pe kam se kam **git bash** install karo.

### Node project shuru karna
```bash
npm init -y            # package.json banao (default values ke saath)
```
```js
// index.js
let firstName = "Harkirat Singh";
console.log(firstName);
```
```bash
node index.js          # file chalao
```
**package.json mein script jodo:**
```json
"scripts": {
  "start": "node index.js"
}
```
```bash
npm run start          # upar wali script chalao
```

**package.json ke fields (metadata):**
- `name`: app / website / library ka naam
- `version`: abhi ka version (jaise `1.0.0`)
- `main`: entrypoint (jaise `index.js`)
- `scripts`: dev ke liye commands
- `keywords`, `author`, `license`, `description`: metadata

### npm (Node Package Manager)
**Kya hai:** JavaScript ka package manager. Libraries aur dependencies manage karta hai: install, update, remove. Rust ka package manager `cargo` hai.

```bash
npm init               # project shuru karo
npm run test           # scripts chalao
npm install chalk      # external dependency install karo
```

```js
const chalk = require('chalk');
console.log(chalk.blue('Hello, world!'));
console.log(chalk.red.bold('This is an error message.'));
console.log(chalk.green.underline('This is a success message.'));
```

### Internal packages (Node ke saath pehle se)
1. **`fs`**: Filesystem, file read / write / update.
2. **`path`**: path se jude kaam.
3. **`http`**: HTTP server banana (agle class mein).

```js
const fs = require('fs');
const path = require('path');
const filePath = path.join(__dirname, 'a.txt');

fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) console.log(err);
    else console.log(data);
});
```

**`path` kyun use karein?**
1. **Cross-platform join:** Windows mein `Users\kirat\dir`, Linux mein `Users/kirat/dir`. `path.join` dono pe sahi banata hai.
2. **Helper functions:** jaise `__dirname` (file ka folder).
3. **Normalize:** `/Users/kirat/Projects/../../Projects` ko saaf karke `/Users/kirat/Projects` banata hai.

### External packages
Dusre log banate aur maintain karte hain. Hum bas unka code use karte hain.
- Example: `express`, `chalk`
- npm page par details milti hain (jaise https://www.npmjs.com/package/chalk), aur kai packages ka GitHub repo bhi hota hai.

### Semantic Versioning (SemVer)
Format: **`MAJOR.MINOR.PATCH`** (jaise `5.3.0`)
- **MAJOR:** bade changes ya breaking changes.
- **MINOR:** naye features, purane se compatible.
- **PATCH:** bug fix, purane se compatible.

**package.json mein version ka matlab:**
| Likha hai | Matlab |
|---|---|
| `"chalk": "^5.3.0"` | 5.3.0 ya usse naya 5.x.x (6.0.0 nahi). Jaise 5.3.1, 5.4.0, 5.5.0 |
| `"chalk": "5.3.0"` | exact version hi |
| `"chalk": "latest"` | sabse naya version (breaking bhi ho sakta hai) |

### package-lock.json
- Record karta hai exact versions of **sabhi dependencies aur unki sub-dependencies** jo `npm install` ke time install hue.
- **Consistency:** har machine pe same versions install hote hain, isliye "mere computer pe chalta hai" wali problem kam hoti hai.
- Real examples: code100x ka `cms` aur `daily-code` repo.

### dependencies (package.json)
**Kya hai:** `package.json` ka wo field jahan project ko chalne ke liye chahiye packages aur unke version range likhe hote hain.
```json
"dependencies": {
  "chalk": "^6.0.1"
}
```
- **Key (`chalk`):** package ka naam (npm pe same naam se milta hai).
- **Value (`^6.0.1`):** version range. `^` ka matlab 6.x.x ka latest, 7.0.0 nahi.
- **`npm install chalk`** se ye line apne-aap add hoti hai aur package `node_modules/` mein aata hai.
- Field ka naam `dependencies` hai, isliye ye package production ke liye zaroori hai.

**chalk v6 ESM-only hai:** `require()` se load nahi hota, `import` se hota hai. Isliye `index.mjs` mein `import chalk from 'chalk'` chalta hai, `index.js` (CommonJS) mein `require('chalk')` nahi.

⭐ **Interview:** `dependencies` vs `devDependencies`? `dependencies` = app chalne ke liye zaroori (jaise `chalk`). `devDependencies` = sirf development ke liye (jaise testing tools). `npm install <pkg> --save-dev` se devDependencies mein jaata hai.

### Project share kaise karein (node_modules nahi bhejte)
**Problem:** `node_modules/` folder bahut bada hota hai (hazaron files). Use zip karke bhejna ya GitHub par push karna galat hai.

**Solution:** Sirf ye files bhejo, `node_modules` nahi:
1. **`package.json`**: kaunse packages chahiye (`dependencies`) aur project ki info.
2. **`package-lock.json`**: exact versions, taaki dono ke computer pe same versions install hon.
3. **Apna code** (jaise `index.js` ya `index.mjs`).

**Friend kya kare:**
```
npm install
node index.js
```
`npm install` `package.json` padhta hai, `package-lock.json` ke exact versions download karta hai, aur `node_modules/` apne-aap bana deta hai.

**Ek tareeka se samjho:** `package.json` ek shopping list hai, `package-lock.json` us list ke exact brand ki list hai, aur `node_modules` wo saamaan hai jo dukaan se khareeda gaya. Saamaan kisi ko dene ki zaroorat nahi, list dono bhej do aur wo khud khareed lega.

**GitHub par bhi yahi rule:** `.gitignore` mein `node_modules` likha hota hai, taaki wo push na ho.

⭐ **Interview:** `node_modules` ko git mein kyun nahi daalte? Wo bada hai, machine-specific hai, aur `package.json` + `package-lock.json` se `npm install` se dubara ban jaata hai.

### Bun
- Node jaisa hi **JS runtime**, server side ke liye.
- Engine: **JavaScriptCore**. Bun **Zig** language mein bana hai.
- Benchmark (PDF ke hisaab se, Linux x64, HTTP requests per second): Bun ~71,375, Deno ~38,445, Node.js ~14,525.
- Install:
  - Linux / Mac: `curl -fsSL https://bun.sh/install | bash`
  - Windows (PowerShell): `powershell -c "irm bun.sh/install.ps1 | iex"`

### Assignments (PDF se)
**1. CLI: word counter**
- Input: `node index.js /Users/kirat/file.txt`
- Output: `You have 10 words in this file`
- Library: `commander` (https://www.npmjs.com/package/commander)

#### Key terms (pehle ye samjho)

- **CLI (Command Line Interface):** terminal mein command likh kar program chalana, jaise `node create_cli.js count z.txt`.
- **Argument:** command ke saath di gayi value, jaise `z.txt`.
- **Option / flag:** `-h`, `--help`, `--version` jaise switches.
- **`process.argv`:** Node ka built-in array jo command line ki saari cheezein rakhta hai.
  - Example: `node countWord.js z.txt` chalaane par `process.argv` = `["/usr/bin/node", "/path/countWord.js", "z.txt"]`.
  - Isliye `process.argv[2]` = `"z.txt"`.
- **`commander`:** npm library jo CLI banane ka kaam aasan karti hai. Arguments parse karti hai, `--help` aur `--version` apne aap banati hai, aur har command ke liye function (`.action()`) jodne deti hai.

#### Dono files ka farak

| | `countWord.js` | `create_cli.js` |
|---|---|---|
| File ka naam kahan se aata hai | `process.argv[2]` (manual) | `commander` ka `.argument('<file>')` |
| Library | Koi nahi (sirf built-in `fs`) | `commander` (`npm install commander`) |
| Run command | `node countWord.js z.txt` | `node create_cli.js count z.txt` |
| Help (`-h`) | Nahi | Haan, apne aap |
| Output | Sirf number: `5` | Sentence: `You have 5 words in this file` |
| Kab use karein | Chhota, ek hi kaam | Kai commands wali CLI (jaise `count`, `add`, `delete`) |

**Example: dono ka output (`z.txt` mein 5 words ho to)**

```bash
node countWord.js z.txt
# 5

node create_cli.js count z.txt
# You have 5 words in this file

node create_cli.js -h
# Usage: counter [options] [command]
# ...
```

#### Kya badla aur kyun (word count ka fix)

- **Update:** `countWord.js` ko instructor ke code (screenshot) se replace kiya gaya: space count + 1 wala logic, `process.argv[2]` ke saath. Ye `"hello\nworld"` jaise multi-line text par galat count dega (1 ki jagah 2 hona chahiye). Sahi method wahi hai jo neeche `split(/\s+/).filter(Boolean)` ke roop mein likha hai.

- **Pehle galat:** `fs.reradFile` (typo), `filename` (variable `fileName` tha), `main(z.txt)` (quotes nahi), aur sirf spaces gin kar `+1` karna.
- **Problem:** `"hello\nworld"` mein ek hi space hai, lekin 2 words hain. Isliye space-count galat tha.
- **Ab sahi:** `data.split(/\s+/).filter(Boolean).length`
  - `split(/\s+/)`: spaces, newlines, tabs, sab par text ko tod deta hai.
  - `filter(Boolean)`: khaali strings (jaise file ke shuru ki jagah) hata deta hai.
  - Example: `"  hello   world\n"` → `["", "hello", "world", ""]` → filter ke baad `2`.
- **Line count ka bhi fix:** `split('\n')` file ke end ke newline ki wajah se ek extra count deta tha. `wc -l` aur ye alag the.

#### `commander` library (detail mein)

**Kya hai?** `commander` ek npm package hai jo Node.js mein CLI banane ka kaam aasan karta hai. Ye tumhare liye arguments padhta hai, help text banata hai, aur sahi command ko sahi function tak bhejta hai.

**Install:** `npm install commander` (project folder mein; `package.json` mein `dependencies` mein add hota hai).

**Main pieces (`create_cli.js` se):**

```js
const { Command } = require('commander');   // 1. Command class import
const program = new Command();              // 2. main program object

program
  .name('counter')                          // 3. program ka naam (help mein dikhta hai)
  .description('CLI to do file based tasks')// 4. short description
  .version('0.8.0');                        // 5. --version ke liye

program.command('count')                    // 6. sub-command: `count`
  .description('Count the number of words in a file')
  .argument('<file>', 'file to count')      // 7. <file> = zaroori argument
  .action((file) => {                       // 8. jab `count` chale, ye function chalega
    // file = wo value jo user ne diya, jaise "z.txt"
  });

program.parse();                            // 9. command line padho aur sahi action chalao
```

| Method | Kaam | Example |
|---|---|---|
| `new Command()` | Naya program banata hai | `const program = new Command();` |
| `.name(...)` | Program ka naam | `.name('counter')` |
| `.description(...)` | Help mein text | `.description('...')` |
| `.version(...)` | `--version` ka output | `.version('0.8.0')` |
| `.command(...)` | Naya sub-command | `.command('count')` |
| `.argument('<x>')` | Zaroori argument (`<>`) | `.argument('<file>')` |
| `.action(fn)` | Command chalne par ye function | `.action((file) => {...})` |
| `.parse()` | Command line ko padh kar kaam karo | `program.parse();` |

**Flow (jab tum chalaate ho `node create_cli.js count z.txt`):**
1. `commander` dekhta hai pehla word `count` hai → `count` command match.
2. `z.txt` ko `<file>` argument mein daalta hai.
3. `.action((file) => ...)` ko `file = "z.txt"` ke saath chalata hai.

**Kyun use karein?** Plain `process.argv` se:
- `--help` aur `--version` khud likhne padte.
- Galat command ya missing argument par error message khud likhna padta.
- Naye commands jodna mushkil hota.

`commander` ye sab apne aap karti hai.

**Common error:** `Cannot find module 'commander'` ka matlab package install nahi hai. Fix: `npm install commander` project folder mein.

#### Setup aur run

1. `cd Web-Development/week-2-js/node.js`
2. `npm install commander` (sirf ek baar; warna `Cannot find module 'commander'` aata hai)
3. `node create_cli.js count <file>`

#### ⭐ Interview

- **`process.argv` kya hai?** Array jo command line arguments rakhta hai: `[0]` = node ka path, `[1]` = script ka path, `[2]` onwards = user ke diye arguments.
- **Commander kyun use karte hain?** Help, version, options aur validation apne aap milte hain; plain `process.argv` mein ye sab khud likhna padta hai.
- **`split(/\s+/)` vs `split(' ')`?** `split(' ')` sirf space par todta hai; `split(/\s+/)` spaces, tabs, newlines sab par todta hai, aur consecutive spaces ko ek maanta hai.
- **`filter(Boolean)` kya karta hai?** Falsy values (`""`, `0`, `null`) hata deta hai. Word count mein ye khaali strings hatane ke liye use hota hai.

**2. Filesystem based todo list**
- CLI se: 1) todo add, 2) todo delete, 3) todo mark as done.
- Saara data `todos.json` file mein store karo.

### Commander ka error (PDF ka example)
Code mein `program.command('count').description(...).argument(...)` chalane par error aaya: `TypeError: program.command(...).description(...).argument is not a function`. PDF mein is error ka fix nahi likha hai. Pehle `npm ls commander` se installed version dekho, aur `.argument()` wale method ka docs check karo (https://www.npmjs.com/package/commander).

### ⭐ Interview
- **Node.js kya hai?** V8 engine pe bana JS runtime, jo JS ko server par chalata hai.
- **Runtime kya hai?** Wo environment jahan code chalta hai (server, browser, device).
- **V8 kya hai?** Google ka open-source JS engine, jo Chrome aur Node dono mein hai.
- **npm kya hai?** JavaScript ka package manager (libraries install / update / manage).
- **`package.json` vs `package-lock.json`?** `package.json` = kaunse packages chahiye (range ke saath). `package-lock.json` = exact versions jo install hue.
- **`^5.3.0` ka matlab?** 5.x.x ka latest, 6.0.0 nahi.
- **Bun kya hai?** Node ka alternative JS runtime, JavaScriptCore engine aur Zig mein bana.
- **`path` module kyun?** Cross-platform paths aur path normalize karne ke liye.
- **Internal vs external package?** Internal: Node ke saath aate hain (`fs`, `path`, `http`). External: npm se install karte hain (`chalk`, `express`).

---

## 4.2 | HTTP Servers (Express)

Notion page: https://petal-estimate-4e9.notion.site/Intro-to-HTTP-26c5803f153b4401aa76e9fac08ac427 (PDF: `notes/4.2 http-servers-express.pdf`)

### Framework aur language

Har backend framework kisi ek language mein likha hota hai. Framework = us language mein ready-made tools (routing, server, JSON handling) jo tumhe dobara na likhne pade.

| Framework | Language |
|---|---|
| Express | Node.js (JavaScript) |
| Spring Boot | Java |
| actix-web | Rust |
| gurrela (image mein yahi likha hai) | Go |

- **Express** Node.js ka sabse popular HTTP framework hai. Ye routes (`app.get`, `app.post`) aur middleware deta hai.
- Har framework ka kaam same hai: incoming HTTP request lena, handler chalana, response bhejna. Bas syntax aur language alag hai.

### ⭐ Interview

- **Express kya hai?** Node.js ka minimal web framework jo HTTP server aur routing ko aasan banata hai.
- **Framework aur library mein farak?** Framework aapka code structure decide karta hai (hum usme code fit karte hain); library aap chahe to call karte ho.
- **Node.js mein HTTP server bina Express ke?** Haan, built-in `http` module se, lekin routing, body parsing aur error handling khud likhni padti hai.
