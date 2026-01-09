import { isMinor, isAdult, isSenior } from "./ageChecker.js";
import { isNegative, isZero, isPositive, isEven, isOdd } from "./numberChecker.js";

const num = 18;

console.log("Is Minor: ", isMinor(num));
console.log("Is Adult: ", isAdult(num));
console.log("Is Senior: ", isSenior(num));
console.log("Is Negative: ", isNegative(num));
console.log("Is Zero: ", isZero(num));
console.log("Is Positive: ", isPositive(num));
console.log("Is Even: ", isEven(num));
console.log("Is Odd: ", isOdd(num));
