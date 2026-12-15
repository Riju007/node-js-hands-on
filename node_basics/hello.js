import cowsay from "cowsay"

const name = process.argv[2];

if (!name) {
    console.log("Usage: node hello.js <name>");
    process.exit(1);
} else {
    console.log(cowsay.say({"text": `Hello ${name}`}));
}
