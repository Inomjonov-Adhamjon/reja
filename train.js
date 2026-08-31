//Task B
// Shunday function tuzing, u 1ta string parametrga ega bolsin, 
// hamda osha stringda qatnashgan raqamlarni sonini bizga return qilsin.

// yechim: for loop string ni aylanib chiqadi, 
// if conditioni agar string ni index valuesi
// 0 ga >= bolsa , 9 dan <= bolsa countga qoshib boradi
// 
function countDigits(string) {
    let count = 0;
    for(let i = 0; i < string.length; i++){
        if(string[i] >= "0" && string[i] <= "9") {
            count++;
        }
    }
    return count
};

const result = countDigits("ad2a54y79wet0sfgb9");
console.log("natija:", result);




// Task A 
// 2 parametrli function tuzing, hamda birinchi parametrdagi letterni ikkinchi
// parametrdagi sozdan qatnashga sonini return qilishi kerak boladi.
// MASALAN countLetter("e", "engineer") 3ni return qiladi.

// masalaning yechimi yechim:
// function countLetter(letter, word) {
//     let count = 0;
//     for(let i = 0; i < word.length; i++){
//         if(word[i] === letter) {
//             count++;
//         }
//     }
//     return count
// };

// const result = countLetter("s", "success");
// console.log("natija:", result);

// function count (letter, word) {
// let search = word.split(letter).length -1
// console.log(`The word "${word}" contains ${search} "${letter}"s`);
// }
// count('e', 'enginneer');


// console.log("jackma maslahatlari");
const list = [
    "yaxshi talaba boling", // 0-20
    "togri boshliq tanlang va kop hato qiling", // 20-30
    "ozingizga ishlashni boshlang", //30-40
    "siz kuchli bolgan narsalarni qiling", // 40-50
    "yoshlarga investitsiya qiling", // 50-60
    "endi dam oling endi foydasi yoq", // 60-
];

// ASYNC functions 
// async function ni ichida core modules ishlamaydi
// async function maslahatBer (a) {
//     if (typeof a !== 'number') throw new Error("Insert a number", null);
//     else if (a <= 20) return list[0]
//     else if (a > 20 && a <= 30) return list[1]
//     else if (a > 30 && a <= 40) return list[2]
//     else if (a > 40 && a <= 50) return list[3]
//     else if (a > 50 && a <= 60) return list[4]
//     else {
//         return new Promise((resolve, reject) => {
//         setTimeout(() => {
//            resolve(list[5])
//         }, 5000)
//         });
//     }
// }

//  calling via then & catch
// console.log("passed here 0");
// maslahatBer(55).then(data => {
//     console.log("javob:", data);
// }).catch(err => {
//     console.log("error", err)
// });
// console.log("passed here 0");

// calling via async await
// async function run() {
//     let javob = await maslahatBer(65);
//     console.log(javob)
//     javob = await maslahatBer(32);
//     console.log(javob)
//     javob = await maslahatBer(41); 
//     console.log(javob)
// }
// run()


// NodeJS event loop and Callback functions

// callbackning birinchi qismi errorga tegishli
// ikkinchi qismi esa biz qaytarmoqchi bolgan dataga tegishli
// function maslahatBer2  (a, callback) {
//     if (typeof a !== 'number') callback("Insert a number", null);
//     else if (a <= 20) callback(null, list[0]);
//     else if (a > 20 && a <= 30) callback(null, list[1]);
//     else if (a > 30 && a <= 40) callback(null, list[2]);
//     else if (a > 40 && a <= 50) callback(null, list[3]);
//     else if (a > 50 && a <= 60) callback(null, list[4]);
//     else {
//         setInterval(() => {
//             callback(null, list[5])
//         }, 1000)
//     }
// }


// console.log("passed here 0");
// maslahatBer2(75, (err, data) => {
//     if (err) console.log("error", err);
//     else {
//         console.log("javob:", data);
//     }
// });
// console.log("passed here 1");