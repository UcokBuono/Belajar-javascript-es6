import { rawPeserta } from "./data/data.js";
import {
    displayPeserta,
    createPesertaMap,
    getUniqueEmails,
    getPesertaByClass,
    getUniquePeserta
} from "./utils/pesertaFormatter.js"
import { Validator } from "./utils/validator.js";

//TASK 1:  Display Peserta with default params
console.log(displayPeserta("AsamJawa", 80));

//TASK 2: Display peserta dari Map
const pesertaMap = createPesertaMap(rawPeserta)
let dwi = pesertaMap.get("dwiyogabaguz@gmail.com")
console.log(displayPeserta(dwi.name, dwi.score));

//TASK 3: Display Total raw vs total Unique
console.log(`Total Raw Data: ${rawPeserta.length}`);
console.log(`Total Unique Peserta: ${getUniqueEmails(rawPeserta).length}`);

//TASK 4: Get Peserta berdasarkan nama kelasnya
console.log("Task 4: Get Peserta berdasarkan nama kelasnya");
const jsFund = getPesertaByClass(getUniquePeserta(rawPeserta),"Javascript Fundamentals")
console.log({jsFund});

//TAKS 5: test validator
const validator = new Validator (85,100);
let testValidatorScoreDwiyoga = pesertaMap.get("dwiyogabaguz@gmail.com");
console.log(validator.getValidationDetail(testValidatorScoreDwiyoga.score));
