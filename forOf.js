const peserta =[
    {fisrtName: "mas Edy", lastName: "fullstack"},
    {fisrtName: "mabk hanny", lastName: "fullstack"},
    {fisrtName: "mas didi", lastName: "fullstack"},
    {fisrtName: "mas gif", lastName: "fullstack"},
    {fisrtName: "mas erwan", lastName: "fullstack"},
    {fisrtName: "mas yoga", lastName: "fullstack"}, 
]

const fullName = [];
for (const p of peserta) {
    fullName.push(`${p.fisrtName} ${p.lastName}`)
}
console.log({fullName});

//tradisional

for (let index = 0;index < peserta.length; index++ ){
    fullName.push(`${peserta[index].fisrtName} ${peserta[index].lastName}`)
}


