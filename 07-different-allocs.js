const {Buffer} = require("buffer")

//const buffer = Buffer.alloc(10000)
//const buffer = Buffer.alloc(10000, 0)
//Both statements in the above are correct.If We dont specify anything for 2nd argument
//It will allocate 0 as a default

const buffer = Buffer.alloc(10000) 

const unsafeBuffer = Buffer.allocUnsafe(10000)

for(let i = 0; i < unsafeBuffer.length; i++ ){
    if(unsafeBuffer[i] !== 0){
       console.log(`Element at position ${i} has value: ${unsafeBuffer[i].toString(2)}`)  
    }
}

//allocUnsafe- Does not bother to allocate 0 or the specified value 
//like alloc.There may be existing data in the allocated piece of memmory
//this method is faster than alloc method.in this case we don't care to just write 
// zero on all the elements or write our actual data


//allocUnsafe -Buffer that you're going to get could have some existing data, and
//that data could be potentially some sensitive data.
//Maybe it's something that you use previously, maybe an API key or a password or whatever else that
//could be important.
//And that data could end up being here in this buffer.
//A hacker could specify something back here
//and then somewhat somehow access that buffer and then be able to see the contents of that memory.
//And that could be problematic if your application is really security sensitive and you have to take
//security really seriously.

// const unsafeBuffer = Buffer.allocUnsafe(10000)
// unsafeBuffer.fill(0);
//By doing above we can fill the elements with 0

//And you could use allocUnsafe if you are sure that you are just going to fill all the elements right off
//if you want to do this, don't leave this unsafe buffer hanging.
//Just fill it up as soon as you can.


//Below methods use allocUnsafe in behind the scene.but here they are filling it asap 
Buffer.from()
Buffer.concat() //To specify a list of buffers.
// And then it's going to return a buffer with all those buffers added together.
//So these two methods will allocate a buffer that is just the right size.
//So they don't allocate a buffer that's bigger than what you require.
//And also they fill it up with the data that you need



