// const EventEmitter = require('events');
// let myEmitter = new EventEmitter();

// // Listener
// myEmitter.on('greet', () => {
//     console.log("Hello from event!");
// });

// myEmitter.emit('greet');
// const fs=require('fs');
// let content = fs.readFileSync('note.txt');
// console.log(content.toString());
// for write into file
const fs=require('fs');
fs.writeFileSync('note.txt','good baby');
let content = fs.readFileSync('note.txt');
console.log(content.toString());

