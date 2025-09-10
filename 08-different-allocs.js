const { Buffer } = require("buffer");

console.log(Buffer.poolSize); //8192
console.log(Buffer.poolSize >>> 1); //4096

//If we allocate below or equal to Buffer.poolSize >>> 1 it will use pre
// allocated memory for create unsafeBuffer
const unsafeBuffer = Buffer.allocUnsafe();

//Below buff doesnt use allocated memory
const buff = Buffer.allocUnsafeSlow();

//Below methods also using pre allocated memory
// if there size match
Buffer.from();
Buffer.concat();
