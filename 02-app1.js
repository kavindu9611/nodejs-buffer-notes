const { Buffer } = require("buffer");

const memoryContainer = Buffer.alloc(4) //4 bytes(32 bits )

memoryContainer[0] = 0xf4
memoryContainer[1] = 0x34
memoryContainer[2] = 0xb6
memoryContainer[3] = 0xff

console.log(memoryContainer)//<Buffer f4 34 b6 ff>
console.log(memoryContainer[0])//244
console.log(memoryContainer[1])//52
console.log(memoryContainer[2])//182
console.log(memoryContainer[3])//255

console.log(memoryContainer.toString("hex"))//f434b6ff