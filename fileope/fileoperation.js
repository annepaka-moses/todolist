const fs=require('fs')
fs.writeFile('moses.txt','Moses created a first line.',(err)=>{
    if(err) throw err;
    console.log('file created data written successfully');

});
fs.readFile('moses.txt','utf8',(err,data)=>{
    if(err) throw err;
    console.log('file after writing something in the file');
    console.log(data);
});
fs.appendFile('moses.txt','This is an 1 appended line.\n',(err)=>{
    if(err) throw err;
    console.log('Data appended 1st time to file');
});
fs.appendFile('moses.txt','This is an 2 appended line.\n',(err)=>{
    if(err) throw err;
    console.log('Data appended 2nd time to file');
});
fs.appendFile('moses.txt','This is an 3 appended line.\n',(err)=>{
    if(err) throw err;
    console.log('Data appended 3rd time to file');
});
// read the file again 
fs.readFile('moses.txt','utf8',(err,updatedData)=>{
    if(err) throw err;
    console.log('file content after appending:');
    console.log(updatedData);

});
// fs.unlink('moses.txt', (err) => {
//           if (err) throw err;
//           console.log('File deleted successfully.');
// });