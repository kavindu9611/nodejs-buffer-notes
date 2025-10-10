const buf1 = Buffer.allocUnsafe(10);
const buf2 = Buffer.allocUnsafe(10);

console.log(buf1.buffer === buf2.buffer); // true
console.log(buf1.byteOffset, buf1.byteLength); //8 10
console.log(buf2.byteOffset, buf2.byteLength);// 24 10


/*
  📝 Explanation for buf1 and buf2

  1️⃣ Allocation from the internal pool
     - Both buf1 and buf2 are small buffers (10 bytes ≤ 4096 bytes), so Node slices them from the same internal memory pool (Buffer.poolSize = 8192 bytes).

  2️⃣ Shared underlying memory
     - buf1.buffer === buf2.buffer → true
       • Both buffers reference the same underlying ArrayBuffer (the pool)
       • They are **slices** of this shared memory, not separate copies

  3️⃣ Offsets, lengths, and padding
     - Internal pool may include **alignment padding** for efficiency (usually 8-byte aligned)
     - Example:
       ```
       Underlying ArrayBuffer (8 KB pool):
       [ ... 8 bytes padding ... | buf1(10 bytes) | 6 bytes padding? | buf2(10 bytes) | ... rest of pool ... ]
       ```
     - buf1.byteOffset = 8 → buf1 starts after 8 bytes of padding
     - buf1.byteLength = 10 → size requested
     - buf2.byteOffset = 24 → buf2 starts after buf1 + internal alignment/padding
     - buf2.byteLength = 10 → size requested
     - Padding ensures proper alignment for CPU/memory efficiency and avoids overlapping slices

  4️⃣ Key points
     - Each buffer has its **own view** into the shared pool (offset + length)
     - Small buffers share memory for efficiency; large buffers (>4096 bytes) get dedicated memory
     - allocUnsafe() is **fast** because memory is not zero-filled
     - byteOffset + byteLength lets Node know exactly which part of the pool each buffer references
*/
