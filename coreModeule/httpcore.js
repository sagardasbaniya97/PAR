var a=require('http');//for importing we need thisone 
a.createServer((req,res)=>{
    res.write("hello serve ji");
    res.write("jai ho");
    res.write("jai ho");
    res.write("jai ho");
    res.end();//it means that i had finised writting
}).listen(3000,()=>{//use port number but it should be 4 digits 
    console.log("server is running, open brower");
})
