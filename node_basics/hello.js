import cowsay from "cowsay";

const name = process.argv.slice(2).join(" ");

if (!name) {
    console.error("Usage: node hello.js <name>");
    process.exitCode = 1;
} else {
    console.log(cowsay.say({text: `Hello ${name}!!`}));
}
