//Store negative value to the buffer
const { Buffer } = require("buffer");

const memoryContainer = Buffer.alloc(4);

memoryContainer.writeInt8(-34, 2);
console.log(memoryContainer.readInt8(2)); //-34
