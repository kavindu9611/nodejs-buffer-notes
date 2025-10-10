//Store negative value to the buffer
const { Buffer } = require("buffer");

const memoryContainer = Buffer.alloc(4);

memoryContainer.writeInt8(-34, 2);
console.log(memoryContainer.readInt8(2)); //-34



// Example: Store and read a negative value in a Node.js Buffer
//
// Step 1: Create a buffer
//   const memoryContainer = Buffer.alloc(4)
//   → Allocates 4 bytes (32 bits) of memory, initialized to zeros.
//     Buffer content initially: [00 00 00 00]
//
// Step 2: Write a signed 8-bit integer
//   memoryContainer.writeInt8(-34, 2)
//   → Writes the number -34 into index 2 (third byte).
//   → Since only 1 byte is written, other bytes remain unchanged.
//
// Step 3: How -34 is stored internally
//   - JavaScript uses “two’s complement” for negative numbers.
//   - Two’s complement steps:
//        1. Write +34 in binary → 0010 0010
//        2. Invert bits → 1101 1101
//        3. Add 1 → 1101 1110
//   - So -34 is stored as binary 1101 1110 → hexadecimal 0xDE
//   Buffer now looks like: [00 00 DE 00]
//
// Step 4: Read the value back
//   memoryContainer.readInt8(2)
//   → Reads 1 byte from index 2, interprets it as a signed value.
//   → Binary 1101 1110 is recognized as negative, returns -34.
//
// Step 5 (optional): Read as unsigned
//   memoryContainer.readUInt8(2)
//   → Interprets the same byte as unsigned (no negative sign).
//   → 0xDE = 222 in decimal.
//
// Summary:
//   writeInt8(value, offset) → stores signed 8-bit integer at given byte position.
//   readInt8(offset) → retrieves the same value as signed integer.
//   Negative values are stored using two’s complement system.

