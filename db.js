const mysql = require("mysql2");
const db = mysql.createConnection({
     host:"localhost",
     user:"root",
     password:"",
     database:"exam",

})
db.connect((err)=>{
    if(err){
        console.log("failed to connect");
    }else{
        console.log("connected to database");
    }


})
module.exports=db;