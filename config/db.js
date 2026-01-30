const mysql2 = require("mysql2");
const db = mysql2.createConnection({

    host : "localhost",
    user: "root",
    password:"rohit@123",
    database:"task_db"
});

db.connect((err)=>{
    if(err){
        console.log("not connect database");
    }else{
        console.log("database successfully connected");
    }
});

module.exports =db;