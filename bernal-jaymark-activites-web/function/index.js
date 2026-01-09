import { hello, helloname } from './display.js';
import {sum, diff,pro, qou} from './compute.js';

hello();
helloname("Jaymark");
console.log()

const add = sum(5, 3);
console.log("the sum is: " + add);
const sub = diff(10, 4);
console.log("the difference is: " + sub);
const mul = pro(6, 7);
console.log("the product is: " + mul);
const div = qou(20, 4);
console.log("the qoutient is: " + div);
