const fs = require('fs');


console.log(1)
const result = fs.readFileSync('test.text', 'utf-8')
console.log(result)