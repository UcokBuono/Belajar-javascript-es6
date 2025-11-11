function greeting(name){
    return "halo " + name;
}
console.log(greeting("dwi yoga"));

const greetingArrow = (name) => `halo, ${name}`;
console.log(greetingArrow("bagus"));

const peserta = {fistName :"Dwi Yoga", lastName:"Bagus"}
const getFullname = (peserta) => {
    peserta.fullName = `${peserta.fistName} ${peserta.lastName}`;
    return peserta.fullName;
}
console.log(getFullname(peserta));