console.log("1: sync start");
setTimeout(() => {
    console.log("2: timeout 0")
}, 0);

setTimeout(() => {
    console.log("3: timeout 100")
}, 100);

Promise.resolve().then(() => {
    console.log("4: promise")
});

console.log("5: sync end");
