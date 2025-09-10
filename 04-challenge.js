// 0100 1000 0110 1001 0010 0001

const { Buffer } = require("buffer");

const buff = Buffer.alloc(3) //24 bits (3 bytes )

buff[0] = 0x48
buff[1] = 0x69
buff[2] = 0x21

console.log(buff)//<Buffer 48 69 21>
console.log(buff.toString("utf-8"))//Hi!

//Notes

// const buff = Buffer.alloc(10)

// buff[0] = 0x48
// buff[1] = 0x69
// buff[2] = 0x21


// console.log(buff)//<Buffer 48 69 21 00 00 00 00 00 00 00>
// Over allocation is not good


// -----------------------------------------------------------

// const buff = Buffer.alloc(1) 

// buff[0] = 0x48
// buff[1] = 0x69
// buff[2] = 0x21


// console.log(buff)//<Buffer 48>
//Not Enough memory causes loosing data
