const express = require("express");
const app = express();
const db = require("./db");
const cors = require("cors");
app.use(cors());
app.use(express.json());
app.post("/department",(req,res)=>{
    console.log(req.body);
    const {name,salary,manager,dep_code} = req.body;
    const sql = "INSERT INTO department(name,salary,manager,dep_code)VALUES(?,?,?,?)";
    db.query (sql,[name,salary,manager,dep_code],(err,result)=>{
          if(err){
            res.send("failed to insert");
          }else{
            res.send("data inserted successfully");
          }      
    });
});
app.get("/department",(req,res)=>{
    const sql = "SELECT*from department";
    db.query(sql,(err,result)=>{
      if(err){
        res.send("failed to insert");
      }else{
        res.json(result);
      }

    });
});
app.get("/department/:id",(req,res)=>{
    const id = req.params.id;
    const sql="SELECT*FROM department where id=?";
    db.query(sql,[id],(err,result)=>{
        if(err){
            res.send("user not found");
        }else{
            res.json(result[0]);
        }
    });


});
app.delete("/department/:id",(req,res)=>{
    const id= req.params.id;
    const sql="DELETE from department where id=?";
    db.query(sql,[id],(err,result)=>{
        if(err){
            res.send("failed to delete");
        }else{
            res.send("user deleted");
        }
    });


});
app.put("/department/:id",(req,res)=>{
    const id =req.params.id;
    const{name,salary,maneger,dep_code}= req.body;
    const sql="UPDATE department set name=?,salary=?,manager=?,dep_code=? where id=?";
    db.query(sql,[name,salary,maneger,dep_code,id],(err,result)=>{
           if(err){
            res.send(" failed to update");
           }else{
            res.send(" updated carefully");
           }

    });
});
app.post("/salary",(req,res)=>{
    const {GrossSalary,TotalDeduction,Netsalary,Month}= req.body;
    const sql = "INSERT INTO salary (GrossSalary,TotalDeduction,Netsalary,Month)VALUES(?,?,?,?)";
    db.query(sql,[GrossSalary,TotalDeduction,Netsalary,Month],(err,result)=>{
        if(err){
            res.send("failed to insert");
        }else{
            res.send("Data inserted carefully");
        }
    });
});
app.get("/salary",(req,res)=>{
   const sql=" SELECT*from salary ";
   db.query(sql,(err,result)=>{
    if(err){
        res.send("failed to select");
    }else{
        res.json(result);
    }
   }); 
});
app.get("/salary/:id",(req,res)=>{
    const id = req.params.id;
    const sql ="SELECT * FROM salary where id=?";
    db.query(sql,[id],(err,result)=>{
       if(err){
        res.send("failed to select");
       }else{
        res.json(result);
       }
    });
});
app.delete("/salary/:id",(req,res)=>{
    const id= req.params.id;
    const sql="Delete from salary where id=?";
    db.query(sql,[id],(err,result)=>{
        if(err){
            res.send("failed to delete");
        }else{
            res.send("deleted carefully");
        }
    });
});
app.put("/salary/:id",(req,res)=>{
    const id= req.params.id;
     const { GrossSalary, TotalDeduction, NetSalary, Month } = req.body;
    const sql= "UPDATE salary set GrossSalary=?,TotalDeduction=?,NetSalary=?,Month=? where id=?";
    db.query(sql,[GrossSalary,TotalDeduction,NetSalary,Month,id],(err,result)=>{
        if(err){
            res.send("User failed to update");
        }else{
            res.send("user updated");
        }
    });
});
app.post("/employee",(req,res)=>{
    const {id,First_name,Last_name,Position,Address,Telephone,Gender,hiredDate}= req.body;
    const sql = "INSERT INTO employee (id,First_name,Last_name,Position,Address,Telephone)VALUES(?,?,?,?,?,?)";
    db.query(sql,[id,First_name,Last_name,Position,Address,Telephone,Gender,hiredDate],(err,result)=>{
        if(err){
            res.send("data failed to insert");
        }else{
            res.send("data inserted carefully");
        }
    });
});
app.get("/employee",(req,res)=>{
const sql="SELECT * FROM employee ";
db.query(sql,(err,result)=>{
    if(err){
        res.send("failed to select");
    }else{
        res.json(result);
    }
});    
});
app.get("/employee/:id",(req,res)=>{
 const id= req.params.id;
 const sql="SELECT * FROM employee where id=?";
 db.query(sql,[id],(err,result)=>{
    if(err){
        res.send("failed to select");
    }else{
        res.json(result);
    }
 });   
});
app.delete("/employee/:id",(req,res)=>{
 const id= req.params.id;
 const sql = "DELETE FROM employee where id=?";
 db.query(sql,[id],(err,result)=>{
    if(err){
        res.send("failed to delete");
    }else{
        res.send("deleted carefully");
    }
 });   
});
app.put("/employee/:id",(req,res)=>{
const id= req.params.id;
const {First_name,Last_name,Position,Address,Telephone,Gender,hiredDate} = req.body;
const sql="UPDATE employee set id=?,First_name=?,Last_name=?,Position=?,Address=?,Telephone=?,Gender=?,hiredDate=? ";
db.query(sql,[id,First_name,Last_name,Position,Address,Telephone,Gender,hiredDate],(err,result)=>{
    if(err){
        res.send("failed to update");
    }else{
        res.send("updated carefully");
    }
});    
});



app.listen(3000,()=>{
     console.log("server is running");

});