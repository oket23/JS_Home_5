// //1
// let userArray = prompt("Enter some array elements separated by commas, dots or spaces").trim()
//     .split(/[,\.\s]+/)                             
//     .map(el => Number(el))             
//     .filter(num => !isNaN(num));       

// console.log(`User array: ${userArray}`);
// console.log(`Max: ${Math.max(...userArray)}`);
// console.log(`Min: ${Math.min(...userArray)}`);

// //2
// let x1 = 3;
// let x2 = 7;
// let y1 = 4;
// let y2 = 1;

// let distance = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));

// console.log(`Distance between points: ${distance}`);

// //3
// let defaultDate = new Date();
// let firstFormatDate = `${defaultDate.getFullYear().toString().padStart(2, "0")}-${defaultDate.getMonth().toString().padStart(2, "0")}-${defaultDate.getDate().toString().padStart(2, "0")}`;
// let secondFormatDate = `${defaultDate.getDate().toString().padStart(2, "0")}/${defaultDate.getMonth().toString().padStart(2, "0")}/${defaultDate.getFullYear().toString().padStart(2, "0")}`;

// console.log(`Date in format YYYY-MM-DD: ${firstFormatDate}`);
// console.log(`Date in format DD/MM/YYYY: ${secondFormatDate}`);

// //3.1
// let inputDate = prompt("Enter the date in the format YYYY-MM-DD:");
// let datePattern = /^\d{4}-\d{2}-\d{2}$/;

// if (!datePattern.test(inputDate)) {
//     console.log("Date entered in incorrect format!");
// } 
// else {
//     let [year, month, day] = inputDate.split("-");
//     let outputDate = `${day}/${month}/${year}`;

//     console.log(`Date in DD/MM/YYYY format: ${outputDate}`);
// }

// //4
// let userString = prompt("Enter a string:").trim();
// const getResultString = (str) => `Your string: ${(str.length > 20) ? str.slice(0, 20) + "..." : str}`;
// console.log(getResultString(userString));

// //5
// let userString = prompt("Enter string:").trim();

// let resultString = userString.split(" ")             
//     .filter(item => item !== "")
//     .join(" ");             

// console.log(`Sentences without extra spaces: ${resultString}`);

// //6
// let userStyle = prompt("Enter style:").trim();

// const formatStyle = style => style.toLowerCase().split("-").map((word, i) => i === 0 ? word : word[0].toUpperCase() + word.slice(1)).join("");

// console.log(`Formatted style: ${formatStyle(userStyle)}`);

// //7
// let userString = prompt("Enter string:").trim();

// const myUpperCase = str => str.split(" ")
//     .map(item => item.charAt(0).toUpperCase() + item.slice(1))
//     .join(" ");                    

// console.log(`String with swapped case: ${myUpperCase(userString)}`);

//8
function updateClock(){
    const now = new Date();
    const nextYear = new Date(now.getFullYear() + 1, 0, 1);
    const diff = nextYear - now;
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24)).toString().padStart(2, "0");
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24).toString().padStart(2, "0");
    const minutes = Math.floor((diff / (1000 * 60)) % 60).toString().padStart(2, "0");
    const seconds = Math.floor((diff / 1000) % 60).toString().padStart(2, "0");

    document.getElementById('days').textContent = days;
    document.getElementById('hours').textContent = hours;
    document.getElementById('minutes').textContent = minutes;
    document.getElementById('seconds').textContent = seconds;
}

setInterval(updateClock, 1000);