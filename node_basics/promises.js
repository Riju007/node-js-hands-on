// const p = new Promise((resolve, reject) => {
//     resolve("Done");
// })
// p.then(value => console.log(value))

// function double(n) {
//     return new Promise((resolve) => {
//         resolve(n * 2);
//     })
// }

// double(5)
//     .then((a) => {
//         console.log(a);
//         return a+1;
//     })
//     .then((b) => {
//         console.log(b);
//     });


// function wait(ms) {
//     return new Promise((resolve) => {
//         setTimeout(() => {resolve(ms)}, ms);
//     });
// }

// wait(3000)
//     .then((value) => {
//         console.log(`Waited: ${value}`)
//         return value * 2;
//     })
//     .then((value)=> {
//         console.log(`Doubled: ${value}`)
//         return wait(5000);
//     })
//     .then((value) => console.log(value))


// promise resolve reject
// function check(n) {
//     return new Promise((resolve, reject) => {
//         if (n > 0 ) resolve(n);
//         else reject(new Error("must be positive"));
//     });
// }

// check(-1)
//     .then((v) => console.log("ok", v))
//     .catch((err) => console.log("caught", err.message))
//     .finally(() => console.log("cleanup"));

// function failAfter(ms) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             reject(new Error("boom"));
//         }, ms)
//     });
// }

// failAfter(500)
//     .catch((err) => console.log("caught: ", err.message))
//     .finally(() => console.log("Cleanup!"));

// failAfter(300)
//     .then((value) => console.log("never"))
//     .catch((err) => console.log("caught", err.message))


const p = new Promise((resolve, reject) => {
    resolve("first")
    resolve("second")
    reject(new Error("third"))
    console.log("After Call")
})


p
    .then((v) => {console.log("then", v)})
    .catch((err) => {console.log("catch", err.message)})
console.log("end")


Promise.resolve(1)
    .then((v) => {throw new Error("Oops " + v); })
    .then(() => console.log("skipped?"))
    .catch((err) => console.log("catch: ", err.message))
