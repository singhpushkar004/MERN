const fs = require('fs');
// const data = fs.readFileSync("data.txt", "utf8");
// console.log(data);
// fs.readFile('data.txt',(err,data)=>{
//   if(err) throw err;
//     console.log(data);
// })
// fs.writeFile('hello.txt'," World",(err)=>{
//     if(err) throw err;
//     console.log("File created");

// })
// fs.appendFile('hello.txt'," How are you?",(err)=>{
//     if(err) throw err;
//     console.log("File appended");
// })
// fs.unlink('hello.txt',(err)=>{
//     if(err) throw err;
//     console.log("File deleted");
// }
// )
// fs.rename('data.txt','mydata.txt',(err)=>{
//     if(err) throw err;
//     console.log("File renamed");
// }
// )
// fs.stat('mydata.txt',(err,stats)=>{
//     if(err) throw err;
//     console.log(stats.isFile());
//     console.log(stats.size);
// });
// fs.mkdir('myfolder',(err)=>{
//     if(err) throw err;
//     console.log("Folder created");
// });
fs.rmdir('myfolder',(err)=>{
    if(err) throw err;
    console.log("Folder deleted");
});