const express = require("express");
const app = express();
const emprouter = require("./routers/routers.js")

app.use(express.json());
app.use("/tasks",emprouter);

const PORT = 8000;

app.get("/",(req,res)=>{
    res.send("this is home page");
});


app.listen(PORT, ()=>{
    console.log(`server is running on port:http://localhost:8000`);
})