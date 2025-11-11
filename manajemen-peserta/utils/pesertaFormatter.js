
// membuat function default parameter lulus/tidak lulus

export const displayPeserta = (name ="unknown", score =0, status=score >= 80 ? "LULUS" : "TIDAK LULUS") =>{
    return `Nama: ${name}, Score: ${score}, Status: ${status}`
}


//distructuring untuk ambil data
export const createPesertaMap = (pesertalist = []) => {
    const pesertaMap = new Map();
    for (const {id, name, email, class:className, score} of pesertalist) {
        pesertaMap.set(email, {id, email,name, class:className, score})
    }
    return pesertaMap;
}

//ambil unique email
export const getUniqueEmails = (pesertalist = []) => {
    // use set
    const emails = new Set (pesertalist.map(p => p.email))
    // return spread unique email
    return [...emails]  
} 

// ambil peserta berdasarkan class
export const getPesertaByClass = (pesertalist = [], pesertaClass) => {
    const result = []
    /*
    * for of
    * bandingkan apakah kelas data sama dengan kelas yang dicari
    * is true: push datanya
    */

    for (const {id, name, email, class:className, score} of pesertalist){
        if (pesertaClass === className) {
            result.push ({id, name, email, class:className, score})
        }
    }
    return result
}

//buat fungsi untk ambil peserta unique
export const  getUniquePeserta = (pesertalist = [])=>{
    
    return [... createPesertaMap(pesertalist).values()]
}