// question 1
// 1) 
// let x = "123";
// num = Number(x) + 7;
// console.log(num); 

// 2)
// function check() {  
//     if (!value)
//         return "No value provided";
//     else
//         return "Value provided";
// }

// 3)
// for (let i = 1; i <=10; i++) {
//     if (i % 2 === 1) {
//         console.log(i);
//     }
// }

// 4)
// const a =[1,2,3,4,5,6,7,8,9,10];
// const even = a.filter(num => num % 2 === 0);
// console.log(even);

// 5)
// let a = [1,2,3];
// let b = [4 ,5 ,6];
// let c = [...a , ...b];
// console.log(c);

// 6)
// let day = "1";
// switch (day) {
//     case "1":
//         console.log("sunday");
//         break;
//     case "2":
//         console.log("monday");
//         break;
//     case "3":
//         console.log("tuesday"); 
//         break;
//     case "4":
//         console.log("wednesday");
//         break;
//     case "5":
//         console.log("thursday");
//         break;
//     case "6":
//         console.log("friday");
//         break;
//     case "7":
//         console.log("saturday");
//         break;
//     default:
//         console.log("invalid day");
// }

// 7) 
// let a = ["a","ab","abc"];
// let result = a.map( str => str.length );
// console.log(result);

// 8)
// function checkDivisibility(num) {
//     if (num % 3 === 0 && num % 15 === 0) {
//         return "Divisible by both 3 and 15";
//     } else if (num % 3 === 0) {
//         return "Divisible by 3";
//     } else if (num % 15 === 0) {
//         return "Divisible by 15";
//     } else {
//         return "Not divisible by 3 or 15";
//     }
// };
// console.log(checkDivisibility(15));

// 9)
// let a = (n)=>{
//     return (n)*(n);
// };
// console.log(a(5));

// 10) 
// const person = { name: 'John', age: 25 };
// const id = `${person.name} is ${person.age}`;
// console.log(id);

// 11)
// const sum = (...num) => num.reduce((a, b) => a + b, 0);
// console.log(sum(1,2,3,6,4,5,8));

// 12)
// function delay() {
//     setTimeout
//     (() => {
//         console.log("success");
//     }, 3000);
// }
// delay();

// 13)
// function maximum(arr) {
//     return Math.max(...arr);
// }
// console.log(maximum([1,2,3,4,5]));

// 14)
// const keys = function(obj) {
//     return Object.keys(obj);
// };
// console.log(keys({name:"john", age:30}));

// 15)
// const split = function(str) {
//     return str.split(" ");
// };
// console.log(split("the quick brown fox"));

// Question 2
// 1) for each :  بتستخدم للتكرار ال array فقط و مينفعش استعمل معاها break , continue 
// example 
// [1, 2, 3].forEach(num => console.log(num));
// for off : ممكن تستخدمها مع ال array و ال string و ال map و ال set
// مرنة اكتر و ينفع استعمل معاها break , continue
// example 
// for (const char of "hello") {
//     console.log(char);
// }

// 2) hoisting بيحصل لما بتعرف داله او متغير قبل ما تعمله تعريف في الكود
// example
// console.log(Var); 
// var  = 5; => undefined

// temporaldead zone : المنطقه اللي بيكون فيها المتغير معرف ب let او const و مش ممكن الوصول ليه قبل تعريفه
// example 
// console.log(letVar); 
// let letVar = 10; => ReferenceError

//3)
// (==)بيساعد في المقارنه بين القيمه بس من غير ما ياخد في الاعتبار نوع البيانات 
//(===) بيساعد في المقارنه بين القيمه و نوع البيانات مع بعض
// example
// console.log(5 == '5'); // true
// console.log(5 === '5'); // false

//4)
//try catch : بتستخدم عشان تتعامل مع الاخطاء اللي ممكن تحصل في الكود بتاعك و تمنع توقف البرنامج
// example 
// async function loadData() {
//   try {
//     const res = await fetch("bad-url");
//   } catch (err) {
//     console.log("Failed to load:", err);
//   }
// }
// منغيرها مكتنش الكود يشتغل لو حصل خطأ

// 5)
// type conversion : هي عملية تحويل نوع بيانات ل نوع بيانات تاني
// example 
// let num = "123";
// let convertedNum = Number(num);
// console.log(convertedNum); // 123
// type coercion : هي عملية تحويل نوع بيانات ل نوع بيانات تاني بشكل تلقائي من قبل الجافاسكريبت
// example 
// let result = '5' + 10; 
// console.log(result); // "510"