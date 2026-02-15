
const fs = require('fs')

// fs.readFile("mydata.txt",'utf-8',(err,data)=>{
//     console.log(data);
    
// })
// fs.writeFile("test.txt","Hello node js",(err,data)=>{
//     if(err) throw err;
//     console.log("File Created Successfully");
    
// })
// fs.appendFile("log.txt","new log \n",()=>{

// })
// fs.unlink('data.txt',()=>{})
fs.mkdir("uploads",()=>{})
fs.writeFile("uploads/file.txt","rajnesh kya dekh rahe ho",(err,data)=>{
    if(err) throw err;
    console.log("file created successfully");
    
})