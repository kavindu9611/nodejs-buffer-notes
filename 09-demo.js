const buf1 = Buffer.allocUnsafe(10);
const buf2 = Buffer.allocUnsafe(10);

console.log(buf1.buffer === buf2.buffer); // true
console.log(buf1.byteOffset, buf1.byteLength); //8 10
console.log(buf2.byteOffset, buf2.byteLength);// 24 10