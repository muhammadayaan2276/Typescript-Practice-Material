// console.log('My name is Ali');
// console.log('my name is owais rana');
// console.log(2+2);
// console.log(5/2);
// console.log("Hello Owais");


// let age = 12;
// // console.log(age);
// let pappaya = "fruit";
// console.log(pappaya);

// age = 16;
// console.log(age);

// ==================================================Let================================

// let add = 98+64;
// // console.log(add);



// add =77+66
// console.log(add);

// ====================const========================



// const myclass = 12;
// console.log(myclass);
// myclass = 10;
// console.log(myclass);

// ==================Datatypes==================
// 1)string
// let favFruit:string = "Mango";
// console.log(favFruit);



// let myName:string="subhan";
// console.log(myName);

// 2)number or float
// let value1:number=22.6;
// console.log(value1);


// let value2:number=-1;
// console.log(value2);

// 3)boolean
// 3)Boolean = For true/false values
// let isStudent:boolean = false;
// console.log(isStudent);
// let isStudent:boolean = true;
// console.log(isStudent);

// let isClass:boolean=true;
// console.log(isClass)

// 4)any
// let randomvalue:any = "muhammad.ayaan.zeeshan123@gmail.com";
// console.log(randomvalue);
// let f: any = "Rana owais yousuf123@gamil.com";
//  console.log(f);
 
// let randomvalue:any="Rana Owais Yousuf147@gmail.com";
// console.log(randomvalue);

// =================Cases=========================

//1)Camel Case:the first letter of the word in lowercase and first letter of each subsequent
// word is in uppercase.No spaces or underscores are used.
//Example:
// let camelCaseExample = "thisIsCamelCase";
// console.log(camelCaseExample);
// let short = "My frind name is atif";
// console.log(short);

// let mySchool = "theSmartSchool"
// console.log(mySchool);

//2)Snake Case:all letters are in lowercase and words are separated by underscores.
//Example:
// let snakeCaseExample = "this_is_snake_case";
// console.log(snakeCaseExample);

// let  myhome="very_beautiful";
// console.log(myhome);

//3)Pascal Case:the first letter of every word is in uppercase,with no spaces or undercores.
//Example:
// let pascalCaseExample = "ThisIsPascalCase";
// console.log(pascalCaseExample);

// let mySchool="NationalGrammarSchool";
// console.log(mySchool);

//Additional primitive datatypes in typescript.

//1)Undefined: represents an uninitialized variable.
// let notAssigned: undefined = undefined;
// console.log(undefined);

//2)Null: represents the intentional absence of any object.
// let empty: null = null;
// console.log(empty);

//3)Symbol:represents a unique value often used as a key of an object property.
// let sym1 = Symbol("cool");
// let sym2 = Symbol("cool");
// console.log(sym1 === sym2);

// let sym1 = Symbol("cool");
// let sym2 = Symbol("cool");
// console.log(sym1 === sym2);

//4)Unknown:similar to 'any' but requires type checking before using it.
// let unknownValue: unknown = "2";
// if(typeof unknownValue === "string"){
//   console.log(unknownValue);
// }

// let unknownValue1: unknown ="5";
// if(typeof unknownValue === "string"){
//     console.log(unknownValue1);
// }

//5)Bigint:represents integers with arbitrary precision.
// let bigNumber: bigint = 1234567891011121314151617181920n;
// console.log(bigNumber);

//console.log(10+2);
// let num1 = 2;
// let num2 = 8;
// console.log(num1+num2);

// console.log(10+444.690)

// let num1=11.2;
// let num2=288.78;
// console.log(num1 %num2);

// let num1=66.6;
// let num2=89.1;
// let num3=64.8;
// console.log(num1+num2*num3);
// console.log(num3-num1+num2);

// String Concatenation
//    let firstName:string = "Ayaan";
//    let  lastName:string = "Khan";
//    let fullName:string = firstName +" "+ lastName;
//   console.log(fullName);

//   let firstName:string =  "Owais";
//   let lastName:string =  "Rajput";
//   let fullName:string= firstName +" "+ lastName;
//   console.log(fullName);

// let greetingsTo:string ="hello";
// let  myName:string = "ayan";
// let fullName:string = greetingsTo +"  "+ myName;
// console.log(fullName);

//let num1 = 10
// let num2 = "20"
// console.log(num1+num2);
//  let n =5;
//  n = n +6;
//  n +=6;
//  n -=1;
//  console.log(n);
// let num1 = 7;

// let r =90;
//  r += 20;
// console.log(r);
// let g =100;
// g -= 89;
// console.log(g);
// let b =110;
// b *= 99;
// console.log(b);

// let b =110;
// b  %= 99;
// console.log(b);

// =============================Operators=================================
// 1)Arithmetic Operator
// 2)Relational Operator
// 3)Logical Operator
// 4)Assignment Operator

// 1)Arithmetic Operator

// a)Additon
// let a = 11;
// let b = 21;
// console.log(a+b);

// let g = 66;
// let j = 33;
// console.log(g+j);

//b)Subtraction
// let f = -33;
// let r  = -11;
// console.log(f-r);

//Multiplication
// let w = 99;
// let u = 88;
// console.log(w*u);

// // Division
// let o = 55;
// let s = 11;
// console.log(o/s);

//Modulus(Remainder)
// let d = 77;
// let h = 44;
// console.log(d%h);

// 2)Assignment Operator

// a)Assignment
// let a = 10;
// console.log(a);

// let grape= 2;
//  let totalGrapes=grape+ 9;
//  console.log(totalGrapes);

// let guava= 6;
// let guavaleft=guava-4;
// console.log(guavaleft);

// 2)Equal to
// let r = "8";
// let y = "7";
// console.log(r === y);

// let n = "5";
// let a = "5";
// console.log(n === a);

// let j = "6";
// let b = "6";
// console.log(j  ===   b);

// Not Equual to
// let r = "7";
// let y = "7";
// console.log(r ==y);
// let j = "6";
// let g = "3";
// console.log(j  !==g);

//Assignment Operator

// 1)Greater Than
// let a=12;
// let b= -13;
// console.log(a>b);

// let f=44;
// let g=11;
// console.log(g>f)

// 2)Less Than
// let b= 20;
// let a=2;
// console.log(a<b);

// let a= 7;
// let t=  2;
// console.log(a<t);

// // 3)Greater Than or equal to
// let a=73;
// let b= 73;
// console.log(a>=b);

// let k= -84;
// let l= -84;
// console.log(k>=l);

// 4)Less Than or equal to
// let b= 27;
// let a=20;
// console.log(a<=b);

// 5)Exponentiation (**)
// let layer : number = 6;
// let apple : number = 4;
// let power : number = layer ** 3;
// console.log(power);

// let layer :  number  = 7;
// let  apple  :  number  = 4;
// let power  :  number  = layer **2;
// console.log(power);

//d)Logical Operator

// 1)And Operator

// Let's say you want to go to the park if it's sunny AND you have free time.
// let isSunny: boolean = true;
// let isWarm: boolean = false;

// let isGoodWeather: boolean = isSunny && isWarm;
// console.log(isGoodWeather);

// let number1: boolean =  true;
// let number2  : boolean = false;
// let number3 : boolean =  number1  &&  number2;
// console.log(number3);

// 2)OR Operator

// let hasCoffee: boolean = true;
// let hasTea: boolean = false;

// let canDrinkSomething: boolean = hasCoffee || hasTea;
// console.log(canDrinkSomething)

// let hasapple : boolean = false;
// let  hasbanana : boolean = false;
// let allfruit : boolean = hasapple || hasbanana;
// console.log(allfruit);

// // 3)NOT Operator
// let isActive: boolean = false;
// let isInactive: boolean = !isActive;
// console.log(isInactive);

// let isGood : boolean = false;
// let isBad : boolean = !isGood;
// console.log(isBad);

// ============================Completed======================================

//Conditional statemnts:

// 1)IF Statement
// let a = 2
// let b = 2
// if(a===b){
//     console.log("It is true");

// let r = 6
// let t = 6
// if(r===t){
//     console.log("It is true");

// }

// }
// let c = 1;
// let d = 1;
// if(c===d){
//     console.log("It is alwaya true");

// }

// 2)If Else Statement
// let a =25;
// let b= 24;
// if(a>=b){
//     console.log("It is equal not greater ");

// }
// else{
//     console.log("It is less not equal");

// }

// let u = 52;
// let y = 25;
// if(u>=y){
//     console.log("It is equal not greater");

// }
// else{
//     console.log("Ii is less not equal");

// }

// let k = 88;
// let e = 99;
// if(k>e){
//     console.log("It is greater");

// }
// else{
//     console.log("It is less");

// }

// // 3)Else if ladder
// let score: number = 80;

// if (score >= 90) {
//   console.log("Grade: A - Excellent!");
// } else if (score >= 80) {
//   console.log("Grade: B - Very Good!");
// } else if (score >= 70) {
//   console.log("Grade: C - Good!");
// } else if (score >= 60) {
//   console.log("Grade: D - Pass");
// } else {
//   console.log("Grade: F - Fail");
// }

// let score: number = 90;

// if (score >= 100)  {
//     console.log("Grade: A - Excellent!");

// } else if (score >= 80) {
//     console.log("Grade: B - Very Good!");

// } else if (score >= 70)  {
//     console.log("Grade: C - Good!");

// }  else if (score >= 60) {
//     console.log("Grade: D - pass");

// } else {
//     console.log("Grade: F  - Fail");

// }

// let marks:  number = 89;
// if (marks >= 70) {
//     console.log("Grade: A+");
// }
// else if (marks >= 60) {
//     console.log("Grade: A");
// }
// else if (marks >= 50) {
//     console.log("Grade: B");
// }
// else if (marks >= 40) {
//     console.log("Grade: C");
// }
// else {
//     console.log("Fail");

// }

// let score: number = 99;
// if  (score  >=  91)   {
//     console.log("Grade:  A+  - Excellent!");

// }  else if (score  >=  85)  {
//     console.log("Grade:   B  - very Good!");

// }  else if (score  >= 79) {
//     console.log("grade:  C  - Good!");

// }  else  if (score   >=   70)   {
//     console.log("Grade:  D  -  pass");

// }  else {
//     console.log("Grade:  F -  fail");

// }

// 4)Switch Case:

// let dayOfWeek: number = 2;

// switch (dayOfWeek) {
//   case 1:
//     console.log("It's Monday!");
//     break;
//   case 2:
//     console.log("It's Tuesday!");
//     break;
//   case 3:
//     console.log("It's Wednesday!");
//     break;
//   case 4:
//     console.log("It's Thursday!");
//     break;
//   case 5:
//     console.log("It's Friday!");
//     break;
//     case 6:
//     console.log("It's Saturday!");
//     break;
//   default:
//     console.log("It's the weekend!");

//     break;
// }

// let Weeks: number = 4;
// switch  (Weeks) {
// case 1:
//     console.log("It's Monday!");
//     break;
// case 2:
//     console.log("It's Tuasday!");
//     break;
// case 3:
//     console.log("It's Wednesday!");
//     break;
// case 4:
//     console.log("It's Thursday!");
//     break;
// case 5:
//     console.log("It's Friday!");
//     break;
// case 6:
//     console.log("It's  Saturday!");
//     break;
// case 7:
//     console.log("It's Sunday");
//     break;
// default:
//     console.log("It's the Weekend!");

//     break;
// }

//Switch Case:

// let seenName: number = 3;

// switch (seenName) {
// case 1:
//     console.log("Summer!");
//     break;
// case 2:
//     console.log("Winter!");
//     break;
// case 3:
//     console.log("Spring!");
//     break;
// case 4:
//     console.log("Autumn!");
//     break;
// default:
//     console.log("No seen matches!");
//     break;
// }

// let monthName = 13;
// switch (monthName) {
// case 1:
//     console.log("jan");
//     break;
//     case 2:
//     console.log("feb");
//     break;
//     case 3:
//     console.log("mar");
//     break;
//     case 4:
//     console.log("apr");
//     break;
//     case 5:
//     console.log("may");
//     break;
//     case 6:
//     console.log("june");
//     break;
//     case 7:
//     console.log("july");
//     break;
//     case 8:
//     console.log("aug");
//     break;
//     case 9:
//     console.log("sep");
//     break;
//     case 10:
//     console.log("oct");
//     break;
//     case 11:
//     console.log("nov");
//     break;
//     case 12:
//     console.log("dec");
//     break;
// default:
//     console.log("none of the above");
// }

// let s = 5;
// let c = 7;
// if(s===c){
//     console.log("It is equal");

// }

// let p = 66;
// let u = 99;
// if(p===u){
//     console.log("It is equal");

// }
// else{
//     console.log("It is not equal");

// }

//Arrays:collection of words

// let names: string[] = ["Alice", "Bob", "Charlie"];
// console.log(names);

// let cities: string[] = ["Karachi","Multan","Islambad","Lahore","Muray"]
// console.log(cities[1]);

// let numbers: number[] = [21 , 67 , 89 , 44 , 99 ,55]
// console.log(numbers);

// let condition: boolean[] = [true ,false];
// console.log(condition);

// let things: any[] = ["apple"  ,"mango" ,"banana" , 0 ,2 , 4, 6 , 8 , false];
// console.log(things);

// Metods of Array :

// 1)Push:to add an element in array
// let array = [1, 2];
// array.push(34)
// console.log(array);

//  let fruit = ["apple","mango","banana"]
// fruit.push("orange")
// console.log(fruit);

// let places = ["gardan" , "park"];
// places.push("ground");
// console.log(places);

// let number = [6,7,8,9,10,11,12]
// let lastnumber =
// number.pop();
// console.log(number);

// let boolean = [false,true];
// let lastElement = boolean.pop();
// console.log(boolean);

// 3)Shift
// let array = [1, 2, 3];
// let firstElement = array.shift(); // firstElement is 1, arr is now [2, 3]
//     console.log(array);

// let names = ["ali","saad","subhan"];
// let firstElement1 = names. shift();
// console.log(names);

// 4)Unshift:
// let arr = [2, 3];
// arr.unshift(1); // arr is now [1, 2, 3]
// console.log(arr);

// let names1 = ["black","white",3,6,7];
// names1.unshift("yellow");
// console.log(names1);

// let names = ["noman", "farman", "subhan"];
// let firstElement = names.shift();
// console.log(names);

// let name = ["noman", "farman", "subhan"];
// let firstElement1 = name.unshift("ayan");
// console.log(name);

// 5)Splice:
// let arr = [1, 2, 3, 4, 5];
// arr.splice(2, 1);
// console.log(arr);

// let numbers = [5,6,7,8,9,10,11,12,13,14,15];
// numbers.splice(5, 3);
// console.log(numbers);

// let number = [1,2,3,4,5];
// number.splice(1,2,9);
// console.log(number);

// // 6)Map()
// let numbers = [1, 2, 3,4,5,6,7,8,9,10];
// let doubled = numbers.map(n => n * 3)
// console.log(doubled); // Output: [2, 4, 6]
// console.log(numbers); // Output: [1, 2, 3] (original array is unchanged)

// let number = [17,18,19,20,21];
// let doubleds = number.map(n => n * 9)
// console.log(doubleds);
// console.log(number);

// let  numbers = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20];
// let doubled = numbers.map(n => n * 17 );
// console.log(doubled);
// console.log(numbers);

// 7)Filter()
// let numbers = [0,1, 2, 3, 4, 5,6,7,8,9,10];
// let evens = numbers.filter(n => n % 2 === 0);
// console.log(evens); // Output: [2, 4]
// console.log(numbers); // Output: [1, 2, 3, 4, 5] (original array is unchanged)

// let numbers = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30];
// let odd = numbers.filter(n => n % 3 ===   0);
// console.log(odd);
// console.log(numbers);

// let numbers = [0,1,2,3,4,5,6,7,8,9,10];
// let evens = numbers.filter(n => n %  8 === 0);
// console.log(evens);
// console.log(numbers);

// let numbers = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15];
// let evens = numbers.filter(n => n % 4 ===0);
// console.log(evens);
// console.log(numbers);

// // 8)Reduce
// let numbers = [1, 2, 3,4,5];
// let sum = numbers.reduce((acc, curr) => acc + curr, 0);
// console.log(sum); // Output: 6

// let sum = [6,7,8,9,10,11,12,13,14,15];
// let sum1 = sum.reduce((acc, curr)  => acc % curr , 0)
// console.log(sum1);

// acc: Accumulator, holding the accumulated value from the previous iterations.
// curr: Current element being processed.
// 0: Initial value of the accumulator.

// let numbers = [1,2,3,4,5,6,7];
// let sum = numbers.reduce( (acc,  curr)  => acc + curr, 0);
// console.log(sum);

// 9)ForEach()
// let names = ["Alice", "Bob"];
// names.forEach(names => console.log(names));

// let number = [10,9,8,7,6,5,4,3,2,1]
// console.log(number);

// let numbers = [3,5,8,2,9];
// numbers.forEach(numbers => console.log(numbers));

//  index of Array
// let array = [23,4,6,100,2,45]

// console.log(array[4]);

// let array = [22,33,44,55,66,77];
// console.log(array[1]);

// Loops:Repeatation of numbers

// // 1)For Loop
// for (let i = 0; i < 5; i++) {
//     console.log(i); // Prints 0, 1, 2, 3, 4
// }
// for (let i = 0; i < 11; i++) {
//     console.log(i);
// }
// for (let i = 10; i < 21; i++) {
//     console.log(i);
// }

// for(let i = 0; i < 21; i++){
//     console.log(i);

// }

// for (let n = 20; n < 41; n++){
//     console.log(n);
// }

// for(let a=9.89 ; a<=10.0;a++ ){
//     console.log(a);

// }

// for (let i = 10; i >= 0; i--) {
//     console.log(i);
//   }
// for (let i = 20; i >= 0; i--) {
//     console.log(i);

// }

// for (let i = 0; i < 20; i++) {
//     if (i % 3 === 0) {
//       console.log(i);
//     }
//   }

// for (let k = 0; k < 61; k++) {
//     if (k % 2 === 0) {
//         console.log(k);

//     }

// }

// for (let v = 0; v < 61; v++) {
//     if (v % 7 === 0) {
//         console.log(v);

//     }
// }

//   for (let i = 0; i < 55; i++)  {
//       if (i % 5 === 0)  {
//           console.log(i);

//       }
//   }


// for (let p = 0; p < 99; p++) {
//     if(p % 9 === 0) {
//         console.log(p);
        
//     }
// }

// // 2)while()
// let count: number = 0;
// while (count < 3) {
//     console.log(count); // Prints 0, 1, 2
//     count++;
// }

// let  count:  number = 0;
// while (count < 21)  {
//     console.log(count);
//     count++;
// }

// let number = [6,8,9,3,5,2,7];
// number.splice(2,6)
// console.log(number);

// 3)Do While

// let a = 19;

// do{
//   console.log("hi how are you");

// }

// while(a<=10)

// let b = 17;

// do{
//     console.log("my father name is yousuf");

// }

// while(b<=11)


// const printTableOfFifteen = () => {
//     for (let k = 1; k <= 15; k++)
//     console.log(`15 ${k} = ${15 * k}`);
    
// }
// printTableOfFifteen();




// for (let l = 0; l < 100; l++){
//     if(l  % 15 === 0) {
//         console.log(l);
        
//     }
// }  

// let count: number = 0;
// while (count < 30) {
//   console.log(count);
//   count++;
// }




//Objects:

// const user = {
//     name: "Alice",
//     age: 30,
//     class: 10,
//     Roll_No:1235,
//   }; 
//  console.log(user.Roll_No);
 
// const her = {
//     name: "moiz",
//     age:  50,
//     class: 11,
//     Roll_No:1234
// }
// console.log(her.class);
// interface Person {
//     name: string;
//     age: number;
//   }
//   const employee: Person = {
//     name: "Bob",
//     age: 45
//   };
//   console.log(employee);
//   interface user {
//       name: string;
//       roll: number;
//   };
//   const person1: user  = {
//       name: "usman",
//       roll: 7659,
//   


// const have =  {
//     name: "ayan",
//     roll: 99987,
//     age: 66
// }
// console.log(have.age)
    
    
    
// //Objects with function type:
//  interface Calculator {
//      add (a:number , b:number):number;
//  }    
    
//  const calc: Calculator = {
//      add(a,b){
//          return a + b;
//      }
//  };

//  console.log(calc.add(5,3));
 
 
// interface Calculator {
//     divide (a: number , b:number) :number;
// }
    
//     const calc: Calculator = {
//         divide (a,b){
//                  return a / b;
//         }
//     }
//     console.log(calc.divide(8,2));