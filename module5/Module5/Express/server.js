const express = require("express");
const app = express();

// GET API  http://localhost:3000/students
app.get("/students", (req, res)=> {
    res.send("Student List");
});

//Start server
app.listen(3000, () =>{
    console.log("server running on port 3000");
});