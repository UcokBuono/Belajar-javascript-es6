// const delay = (ms) => new Promise(resolve => setTimeout(resolve,ms));


// const fetch = () => {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => resolve ("Success Fetched Data!"),3000)    
//     });
// }

// //lakukan fetch
// fetch().then(data => console.log(data))


// delay(500).then(() => console.log ("sudah setengah detik"))



// async function ambilDataPengguna() {
//   try {
//     console.log("⏳ Mengambil data dari API...");

//     const response = await fetch('https://jsonplaceholder.typicode.com/users');

//     if (!response.ok) {
//       throw new Error(`HTTP error! Status: ${response.status}`);
//     }

//     const data = await response.json();
//     console.log("✅ Data pengguna berhasil diambil:");
//     console.log(data);

//   } catch (error) {
//     console.error("❌ Terjadi kesalahan:", error.message);
//   } finally {
//     console.log("✨ Selesai memproses API.");
//   }
// }

// ambilDataPengguna();


//fetch JSON api placeholder
const fetchApi = async () => {
    try{
        const response = await fetch ('https://jsonplaceholder.typicode.com/todos/1')
        console.log(response);

        if(!response.ok){
            throw new Error(`Error : ${response.status}`)
        }

        const data = await response.json();
        console.log(data)       
    } catch(error){
        console.error("Error Fetching Data:",error.massage);
    };
};

fetchApi();