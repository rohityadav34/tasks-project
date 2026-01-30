
const db = require("../config/db");

const createtasks = (req ,res)=>{
  const{id , title, description } = req.body;
  const sql = "insert into tasks(id , title, description ) values(?,?,?)";
  db.query(sql,[id , title, description ],(err,data)=>{
    if(err){
        console.log(err);
        return res.status(500).json({error:"internal server error"})
    }else{
        return res.send(
            id , title, description
        )
    }
  })
};

const singletasks = (req ,res)=>{
 const id = req.params.id;
  let sql = "select * from tasks where id = ?";
db.query(sql,[id],(err,data)=>{
    if(err){
        console.log(err);
        return res.status(500).json({error:"internal server error"});
    }else{
        return res.send(data)
    }
})
};

const alltasks = (req ,res)=>{
let sql = "select * from tasks";
db.query(sql,(err,data)=>{
    if(err){
        console.log(err);
        return res.status(500).json({error:"internal server error"});
    }else{
        return res.send(data)
    }
})
};

const updatetasks = (req ,res)=>{
    const id = req.params.id;
    const { title, description } = req.body;

    const sql = "UPDATE tasks SET title = ?, description = ? WHERE id = ?";

    db.query(sql,[title, description, id],(err,data)=>{
        if(err){
            console.log("SQL ERROR:", err);
            return res.status(500).json({error:"internal server error"});
        }else{
        return res.json({ title, description
        })
    }
    });
};

const deletetasks= (req ,res)=>{
     const id = req.params.id;
     const sql = "delete from tasks where id =?";
     db.query(sql,[id],(err,data)=>{
        if(err){
            console.log(err);
            return res.status(500).json({error:"internal server errror"})
        }else {
            return res.send(data)
        }
     })
};

module.exports = {createtasks,singletasks,alltasks,updatetasks,deletetasks};