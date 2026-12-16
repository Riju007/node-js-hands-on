function greet(name, role) {
    console.log(`Hello ${name} (${role})`)
}

const timeoutID = setTimeout(greet, 1500, "Alex", "Developer")
console.log(timeoutID)
setTimeout(() => {
    console.log("test")
}, 0);