const { Buffer, constants } = require("buffer");

const b = Buffer.alloc(4e9); //4GB

//b.length is size of the buffer in bytes

setInterval(() => {
  //   for (let i = 0; i < b.length; i++) {
  //     b[i] = 0x22;
  //   }

  b.fill(0x22);

  //fill()- Exactly same as for loop in the above.but fill is faster.fill go and fill all
  //the elements in buffer with 0x22
}, 5000);

//Tell how much buffer can allocate by default
console.log(constants.MAX_LENGTH); //4294967296 (4GB)
