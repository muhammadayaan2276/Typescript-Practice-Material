// let name1 = "Muhammad";
// console.log(name1);
//  name1 = "Ayaan";
// console.log(name1);
// let age = 5
// console.log(age);
// const color = "blue"
// console.log(color);
// let size = 11 
// console.log(size);

//Datatypes in Typesscript

// 1)String = for textual data
// let userName:string = "Ayaan Zeeshan";
// console.log(userName);

// 2)Number = For numeric values (integers and floating point numbers)
// let age:number = 17;
// console.log(age);

// 3)Boolean = For true/false values
// let isStudent:boolean = false;
// console.log(isStudent);

// 4)Any = For variables that can hold any type of data
// let randomvalue:any = "muhammad.ayaan.zeeshan123@gmail.com";
// console.log(randomvalue);

// Strongly typed syntax
// let a: string = "Ayaan";
// let b: number = 10;
// let c: boolean = true;
// console.log(a,b,c);

//Type interference(automatically determine the type of variable)
// let e = "UAE";
// let f = 123;
// let g = false;
// console.log(e,f,g);

//  let and const are two ways to declare variables in typescript.

// let currentBalance = 100; //this value can be changed
// const accountNumber = "12365"; //this value remains constant
// console.log(currentBalance,accountNumber);

// currentBalance = 44; //this is allowed.
//  accountNumber = "12398"; // cannot assign to "accountNumber" because it is constant.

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

//4)Unknown:similar to 'any' but requires type checking before using it.
// let unknownValue: unknown = "Hello";
// if(typeof unknownValue === "string"){
//   console.log(unknownValue);
// } 

//5)Bigint:represents integers with arbitrary precision.
// let bigNumber: bigint = 1234567891011121314151617181920n;
// console.log(bigNumber);

//Case Sensitive

//1)Camel Case:the first letter of the word in lowercase and first letter of each subsequent
// word is in uppercase.No spaces or underscores are used.
//Example:
// let camelCaseExample = "thisIsCamelCase";
// console.log(camelCaseExample);

//2)Snake Case:all letters are in lowercase and words are separated by underscores.
//Example:
// let snakeCaseExample = "this_is_snake_case";
// console.log(snakeCaseExample);

//3)Pascal Case:the first letter of every word is in uppercase,with no spaces or undercores.
//Example:
// let pascalCaseExample = "ThisIsPascalCase";
// console.log(pascalCaseExample);




