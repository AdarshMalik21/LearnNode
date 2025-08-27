const data = require("fs")
data.writeFileSync("Hello.txt","Hello Node.js")

const readData = data.readFileSync("Hello.txt","utf-8")
console.log(readData)

data.appendFileSync("Hello.txt","Practice makes perfect!")
const readD = data.readFileSync("Hello.txt","utf-8")
console.log(readD)