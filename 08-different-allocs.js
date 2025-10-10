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


/*
  🧠 Buffer Pool in Node.js

  - Node.js maintains an internal memory pool (Buffer.poolSize = 8192 bytes = 8 KB by default)
    to speed up small buffer allocations.
  - When you call Buffer.allocUnsafe(size) or Buffer.alloc(size), Node may not allocate
    new memory from the OS. Instead, it uses a **shared memory pool** reserved in advance.

  ⚙️ How It Works Internally

  1️⃣ Preallocated pool
     - At Node startup, an 8 KB memory pool is created.
     - Internal pointer: poolOffset = 0
       ```
       [ 8 KB of raw memory ]
       ^ poolOffset
       ```

  2️⃣ Allocating small buffers
     - If requested size ≤ Buffer.poolSize >>> 1 (4096 bytes = 4 KiB), Node slices memory from the pool.
     - Example:
       const buf1 = Buffer.allocUnsafe(1000);
       const buf2 = Buffer.allocUnsafe(2000);
       ```
       buf1 → bytes 0–999
       buf2 → bytes 1000–2999
       poolOffset moves forward
       [##########..........]  3000 bytes used ↑
       ```
     - Buffers share the same underlying pool but reference different slices.
     - **Buffer.alloc(size)** behaves similarly for small buffers but **fills memory with zeros**.

  3️⃣ Why half the pool (4096) is used as cutoff
     - Using half the pool ensures small buffers fit without wasting memory.
     - If a buffer ≤ 4096 bytes, it can share the pool efficiently.
     - Buffers > 4096 bytes bypass the pool:
         • Avoids fragmenting the pool with large allocations
         • Allocates a dedicated memory region for large buffers
     - This improves performance and reduces memory waste.

  4️⃣ Pool exhaustion
     - If a new buffer doesn’t fit the remaining pool:
         • Node allocates a **new 8 KB pool**
         • Resets poolOffset = 0
         • Continues allocating from the new pool

  5️⃣ Large allocations
     - Buffers larger than 4096 bytes bypass the pool:
       const bigBuf = Buffer.allocUnsafe(10000); // Allocates new memory region
     - Large allocations don’t use the shared pool to avoid fragmentation.
     - This applies to **both allocUnsafe() and alloc()**.

  6️⃣ Buffer.allocUnsafeSlow()
     - Always bypasses the pool, even for small allocations:
       const buf = Buffer.allocUnsafeSlow(1000);
     - Useful for long-living or sensitive data.

  7️⃣ Memory visualization
     ```
     POOL #1 (8 KB)
     |--- buf1(1000) ---|--- buf2(2000) ---|--- buf3(500) ---|
     ↑                                            ↑
     poolStart                                  poolOffset

     After pool fills:
     POOL #2 created (8 KB)
     poolOffset reset → 0
     ```

  ⚡ Summary Table
  | Situation                     | Uses Pool? | Memory cleared? | Description                         |
  |--------------------------------|------------|----------------|-------------------------------------|
  | Buffer.allocUnsafe(size ≤ 4096)| ✅ Yes     | ❌ No          | Allocates from shared pool          |
  | Buffer.allocUnsafe(size > 4096)| ❌ No      | ❌ No          | Allocates new memory directly       |
  | Buffer.alloc(size ≤ 4096)      | ✅ Yes     | ✅ Yes         | Allocates from shared pool, zero-filled |
  | Buffer.alloc(size > 4096)      | ❌ No      | ✅ Yes         | Allocates new memory, zero-filled   |
  | Buffer.allocUnsafeSlow()       | ❌ No      | ❌ No          | Always allocates new memory         |
  | Buffer.from(array/string)      | ✅ Sometimes | Depends      | Uses pool if size fits              |
  | Buffer.concat()                | ✅ Sometimes | Depends      | Uses pool if total fits             |

  🧩 Why “Unsafe”?
  - allocUnsafe() doesn’t zero-fill memory; it may contain old data.
    ```
    const buf = Buffer.allocUnsafe(1000);
    console.log(buf); // Random leftover bytes
    ```
  - Buffer.alloc(size) always zero-fills memory:
    ```
    Buffer.alloc(1000); // All bytes = 0
    ```
*/



/*
  📝 Buffer.alloc() vs Buffer.allocUnsafeSlow()

  1️⃣ Buffer.alloc(size)
     - May use the **internal memory pool** for small buffers (≤ 4096 bytes)
     - Allocates **new memory** for large buffers (> 4096 bytes)
     - **Zero-fills** the memory (all bytes = 0)
     - Safer, but slightly slower due to initialization
     - Use case: when you want **clean memory** without leftover data

     Example:
     const buf = Buffer.alloc(10);
     console.log(buf); // All bytes = 0

  2️⃣ Buffer.allocUnsafeSlow(size)
     - **Always bypasses the pool**, regardless of size
     - Allocates **dedicated memory**
     - **Does not zero-fill** — memory may contain leftover data
     - Faster than Buffer.alloc(), but potentially unsafe
     - Use case: long-living buffers or when you need **isolated memory**

     Example:
     const buf = Buffer.allocUnsafeSlow(10);
     console.log(buf); // May show random leftover bytes

  ⚡ Key Differences:

  | Feature                 | Buffer.alloc()           | Buffer.allocUnsafeSlow()       |
  |-------------------------|------------------------|-------------------------------|
  | Uses internal pool?      | ✅ Sometimes (small)    | ❌ Never                      |
  | Memory zero-filled?      | ✅ Yes                  | ❌ No                         |
  | Allocation speed         | Slower                  | Faster                        |
  | Memory isolation         | Shared pool or new      | Always new dedicated memory   |
  | Use case                 | Safe memory             | Long-living / sensitive memory|
*/


