// array destructuring
const fullStack = ["Front End","Back End", "Database"];
console.log(fullStack[0],fullStack[1],fullStack[2])

const [f,b,d] = fullStack;
console.log({f,b,d});

//object destucturing
const biodata = {fisrtName: "Dwiyoga", lastName:"Bagus", age:17}
const{fisrtName,lastName, age} = biodata;


console.log ({fullName : `${fisrtName}, ${lastName}`, age});
console.log(biodata)