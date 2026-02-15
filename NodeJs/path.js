const { log } = require('console');
const path = require('path');
// path1 = 'folder1/folder2/file.txt';
// const fullPath = path.join("folder", "subfolder","abcs", "file.txt");
// console.log(fullPath); 
// console.log(path.dirname(path1));//
// const a = path.resolve('folder1','folder2','file.txt');
// console.log(a);
// console.log(path.extname(path1));//
// console.log(path.basename(path1));//
console.log(__dirname);
log(path.parse(__filename).ext);
