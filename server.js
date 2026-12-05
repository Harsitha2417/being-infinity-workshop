const express = require("express");
const app = express();
const port = process.env.PORT || 8080;

console.log("I am server.js");
app.use(express.static("frontend"));

app.listen(port,function(){
    console.log("Server is running on ports: http://localhost:"+port);
});

