const { Buffer } = require("buffer");

const memoryContainer = Buffer.alloc(4) //4 bytes(32 bits )

// console.log(memoryContainer)//<Buffer 00 00 00 00>
// console.log(memoryContainer[0]) // 0

memoryContainer[0] = 0xf4

console.log(memoryContainer)//<Buffer f4 00 00 00>
console.log(memoryContainer[0]) //244