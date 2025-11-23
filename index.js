const express = require("express")
const app = express();


const PORT = 3000;



app.get('/',(req,res) =>{
    res.send("hello ji")
})


app.get('/:id chai',(req,res) =>{
    res.send(`hello World ${req.params.id}`);
});





if(require.main === module){
    app.listen(PORT,() => console.log(`Server runnign onthe port${PORT}`))
}





module.exports = app;