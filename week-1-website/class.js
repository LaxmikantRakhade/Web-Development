
// classes, object 1. key vlue pair  object 2. objects in class and methods


// // calculating area of rectangle by normal function
// const rect = {               // object: rectangle ki details ek jagah
//     width : 3,
//     height : 2,
//     color : "Black"
// }
// function Area(rect){         // function alag hai, object usko bhejna padta hai
//     return rect.width * rect.height;   // 3 * 2 = 6
// }
// const ans = Area(rect);      // function bulaya, 6 mila
// console.log(ans)             // 6


// calculating area of rectangle using classes

class Rectangle {                       // blueprint (saancha), abhi koi rectangle nahi bana
    constructor(width, height, color) { // new Rectangle(...) likhte hi ye apne aap chalta hai
        this.width = width;             // this = naya object, bahar se aayi width usme save
        this.height = height;           // height object mein save
        this.color = color;             // color object mein save
    }

    area() {                                   // method: object ka apna function
        const area = this.width * this.height; // isi object ki width * height
        return area;                           // answer wapas bhejo jahan se bulaya
    }

    paint() {                                              // method: color print karta hai
            console.log(`Painting with color ${this.color}`); // ${} se variable string mein
    }

}                                       // class khatam
// creating instance of the rectangle class / object of the rectangle
const rect = new Rectangle(2, 4,"black") // new = khali object, constructor ne bhara → {width:2, height:4, color:"black"}
const area = rect.area();                // area() chala, this = rect, 2 * 4 = 8
console.log(area)                        // Output: 8
rect.paint();                         // ye chalao toh: Painting with color black



// print current time 
const time = new Date();   // create a new object of a date class
console.log(time);  // I callled the function on the object 
console.log(time.getFullYear());
console.log(time.getTime());
console.log(time.getDay());  //sun-0 mon-1 ..sat-6


// Map class: key-value pair store karta hai
const map = new Map();          // khali Map bana
map.set("name", "Shriii");       // key = name, value = Laxmi
map.set("age", 20);             // key = age, value = 20
console.log(map.get("name"));   // Laxmi
console.log(map.get("age"));    // 20




