const fs = require('fs');
const key = fs.readFileSync('./zap-shift-client-5977a-firebase-adminsdk-fbsvc-59ba0f376e.json', 'utf8')
const base64 = Buffer.from(key).toString('base64')
console.log(base64)