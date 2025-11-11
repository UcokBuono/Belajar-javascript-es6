const numbers = [87, 67,89,78,123,3];
console.log(...numbers);

let maximum = Math.max(...numbers);
let minimum = Math.min(...numbers);
console.log({minimum, maximum});

const fullName = {
    fisrtName: "Dwi Yoga",
    lastName: "Bagus"
}

const profile = {
    age:18,
    city: "Jakarta"
}

let identity = {...fullName, ...profile} // menambahkan dua objek
let withStatus ={...fullName, active:true} // menambah properti
let override = {...fullName, lastName :"Fitrah", age:28 } //mengganti properti
console.log ({identity, withStatus,override});