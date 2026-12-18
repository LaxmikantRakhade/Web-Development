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
7. [Promises](#7-promises-in-progress)
8. [Terminal aur Folder](#8-terminal-aur-folder)
9. [Meri Galtiyan](#9-meri-galtiyan)

---

## 1. HTML
**Kya hai:** page ka *structure* (kya dikhega). Practice file: `index.html`

```html
<head><title>My First Website</title></head>  <!-- tab pe jo naam dikhta hai -->
<body> ... </body>                            <!-- page pe jo dikhta hai -->

<h1> ... </h1>          <!-- sabse bada heading, h6 sabse chhota -->
<b> <i> <u>             <!-- bold, italic, underline -->
<br />                  <!-- nayi line -->

<div> ... </div>        <!-- block: poori width, nayi line se shuru -->
<span> ... </span>      <!-- inline: sirf text jitni jagah -->

<a href="https://google.com">google</a>                  <!-- link, same tab -->
<a target="_blank" href="https://google.com">google</a>  <!-- link, naya tab -->

<img width="600" src="photo.jpg" />                 <!-- image -->
<input type="text" placeholder="Enter your name" /> <!-- input box -->
<button>Resume</button>                             <!-- button -->
```

**⭐ Interview**
- **div vs span?** div block hai (poori width, nayi line). span inline hai (sirf content jitni jagah).
- **`target="_blank"` kya karta hai?** link naye tab mein kholta hai.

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
float: right;                     /* right side chipka do */
```

**⭐ Interview**
- **padding vs margin?** padding andar ki jagah, margin bahar ki.
- **class vs id?** class kai elements pe (`.naam`), id ek page pe ek hi baar (`#naam`).
- **Flexbox kya hai?** `display: flex` se elements ko line mein align karna. `justify-content` horizontal jagah set karta hai.

---

## 3. JavaScript Basics
**Kya hai:** page ko *kaam karne wala* banana (logic). Practice: `index.js`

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

### Single-threaded
**Definition:** JS ke paas ek hi "haath" (thread) hai. Ek time pe ek hi line chala sakta hai.

Isliye async zaroori hai. Agar JS har slow kaam ka khud wait karta, toh website atak jaati (button click bhi kaam nahi karta).

### setTimeout: kuch der baad code chalao
```js
setTimeout(function () {       // 1. kya chalana hai (callback)
    console.log("2 sec baad");
}, 2000);                      // 2. kitni der baad (milliseconds), 1000 ms = 1 sec
```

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

## 7. Promises (in progress)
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

**⭐ Interview**
- **Promise ki states?** pending, fulfilled, rejected.
- **`.then()` vs `.catch()`?** then success pe, catch error pe. Dono mein se ek hi chalta hai.
- **Promise kyun, callback kyun nahi?** Callback ke andar callback ke andar callback = **callback hell** (padhna mushkil). Promise se `.then()` ki seedhi chain banti hai.

---

## 8. Terminal aur Folder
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

## 9. Meri Galtiyan
| Galti | Kya hua | Fix |
|---|---|---|
| `consol.log()` | `ReferenceError: consol is not defined` | spelling `console` |
| `console.log(sum)` | function ka code print hua | answer wala variable print karo (`ans`) |
| `"10" + 20` | `"1020"` | `parseInt("10") + 20` |
| loop ke andar `return` | 15 ki jagah 6 aaya | `return` loop ke bahar |
| `readFileSync("a.txt")` | `ENOENT`: file nahi mili | file wale folder se chalao |
| ek file mein do baar `const fs = ...` | `SyntaxError: Identifier 'fs' has already been declared` | ek naam ek hi baar declare karo, purana code comment karo |
| `readFile` callback mein `err` check nahi kiya | file nahi thi toh `undefined` print hua | `if (err) {...} else {...}` lagao |
