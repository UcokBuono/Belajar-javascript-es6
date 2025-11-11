// map
const peserta = new Map ([
    [101, {fisrtName: "mas Edy", lastName: "fullstack"}],
    [102, {fisrtName: "mabk hanny", lastName: "fullstack"}],
    [103, {fisrtName: "mas didi", lastName: "fullstack"}],
    [104, {fisrtName: "mas gif", lastName: "fullstack"}],
    [105, {fisrtName: "mas erwan", lastName: "fullstack"}],
    [106, {fisrtName: "mas yoga", lastName: "fullstack"}], 
]);
//mengambil by id
console.log(peserta.get(101));
console.log(peserta.has(125));
console.log(peserta.size);

//Set
const languages = new Set()
languages.add("PHP")
languages.add("JavaScript")
languages.add("PHP")
console.log(languages.size)

// loop
const fullName = [];
for (const ids of peserta) {
    for(id of ids){
        if (id.fisrtName){
            fullName.push(`${id.fisrtName} ${id.lastName}`)
        }
    }
}

console.log([... new Set(fullName)]);