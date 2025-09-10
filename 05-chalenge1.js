//Another method of doing same challenge of challenge.js

// 0100 1000 0110 1001 0010 0001

const { Buffer } = require("buffer");

// const buff = Buffer.from([0x48, 0x69, 0x21])
// console.log(buff.toString("utf-8"))

// const buff = Buffer.from("486921" , "hex")
// console.log(buff.toString("utf-8"))

const buff = Buffer.from("Hi!" , "utf-8")
console.log(buff)//<Buffer 48 69 21>
console.log(buff.toString("utf-8"))//Hi!