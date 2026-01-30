const express = require("express");
const router = express.Router();
const {createtasks,singletasks,alltasks,updatetasks,deletetasks} = require("../controllres/controllers");

// create tasks
router.post("/", createtasks);

//single tasks
router.get("/:id",singletasks);

// get all tasks
router.get("/",alltasks);

// update tasks
router.put("/:id",updatetasks);


// delete tasks 
router.delete("/:id",deletetasks);

module.exports = router;