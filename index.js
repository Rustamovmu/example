// Module package core
// setTimeout(function ()  {
//     console.log('Hello world'); 
// }, 5000);
// let count = 0;
// setInterval(function ()  {
//     console.log('Hello world', count); 
//     count++;
// }, 500);

// const fs = require('fs');
// const { networkInterfaces } = require('os');
// const data = fs.readFileSync('input.txt', 'utf-8');
// console.log(data);

// fs.writeFileSync("./input.txt",` ${data} \n\t\t by Nathan`);
// const new_data = fs.readFileSync('input.txt', 'utf-8');
// console.log(new_data);

// External module
// const moment = require('moment');
// const time = moment().format();
// console.log(time);

// const moment = require('moment');

// setInterval(function ()  {
//     const time = moment().format();
//     console.log("hozirgi vaqt: ", time); 
// }
// , 1000);

// const inquirer = require('inquirer');

// inquirer
//   .prompt([
//     {
//       type: 'input',
//       name: 'number',
//       message: 'What is your favorite number?'
//     }])
//   .then(answers => {
//     console.log(`Your favorite number is: ${answers.number}`);
//   })
//     .catch(error => {
//         console.error('An error occurred:', error);
//     });

// const validator = require('validator');

// // const test = validator.isEmail('test@example.com');
// // console.log(" Is valid email: ", test);
// // const test = validator.isInt('12345');
// // console.log(" Is valid integer: ", test);
// const test = validator.isURL('https://www.example.com');
// console.log(" Is valid URL: ", test);

// const { v4: uuidv4 } = require('uuid');

// const uniqueId = uuidv4();
// console.log("Generated UUID: ", uniqueId);

// const chalk = require('chalk');

// console.log(chalk.blue('Hello world!') + uniqueId + chalk.red(' This is a colorful message!'));

let num = 0;
setInterval(() => {
    console.log("hisob chiqarish:", num);
    num++
},1000);