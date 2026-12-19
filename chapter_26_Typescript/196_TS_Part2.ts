//Primitive Types
let name: string = "Gopi"
let age: number = 23;
let pi: number = 3.14;
let distance_to_moon: number = 2321434343;
let isActive: boolean = true
let nullValue: null = null
let undefinedVal: undefined;

//Arrays
let numbers: number[] = [23, 56, 12]
let names: Array<String> = ["abc", "xyz"]

//Any(avoid when possible)
let anything: any = "hello"

//unknown(safer than any)
let unknownValue: unknown = "hello I am unknown"

let message: string = "Hello, TypeScript!";
let count: number = 42;
// let isActive: boolean = true;

console.log("Message: " + message)
console.log(undefinedVal)
console.log(isActive)