console.log('Hello Bye');
var name = 'jaymark';
console.log(name);
console.log("name: ", name);
console.log("name: " + name);

let fname = "jaymark";
const lname = "bernal";

console.log("My name is: "+fname +" " + lname);

const first = 20;
const second = 50;
const sum = first+second;
const difference = second-first;
const product = first*second;
const division = second/first;

console.log("The sum is " + sum);
console.log("The difference is " + difference);
console.log("The product is " + product);
console.log("The division is " + division);

for (let a = 0; a<5; a++) {
    console.log(a);
}

let counter = 10;
while( counter > 0){
    console.log(counter);
    counter--;
}

const student = ["Francis", "jay mark", "abigail"];
student.forEach((s)=>{222
    console.log("Hello ", s);

})

const age =18;
if(age >=18){
    console.log("You are legal age");
    }
else{
    console.log("You are minor");

}

const ages = [18,10,21,9,99];
ages.forEach(m=>{
    if(m>=18){
        console.log(m, "is legal age");
    }
    else{
        console.log(m, "is minor");
    }
})