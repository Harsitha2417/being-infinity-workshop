const express = require("express");
const app = express();
const port = process.env.PORT || 8080;

// console.log("I am server.js");
app.use(express.static("frontend"));
app.use(express.json());
const users = [
    {
        "id":1,
        "name":"John Doe",
        "image": "john.png",
        "gender":"Male"
    },
    {
        "id" :2,
        "name":"Jane",
        "image": "jane.png",
        "gender":"Female"
    }
]
var newId=3;

app.get("/api/users",function(req,res){
    if(users.length==0){
         res.status(200).json({
            "message":"0 users found"
        })
    }
    res.status(200).json(users);
});

//Create
app.post("/api/users",function(req,res){
    // console.log(req.body);
    // return res.json({});

    if(!req.body.name)
    {
        res.status(400).json({"message" : "name is required"})
    }
    if(!req.body.gender)
    {
        res.status(400).json({"message" : "gender is required"})
    }
    if(!req.body.image)
    {
        res.status(400).json({"message" : "image is required"})
    }
    const newUser = {
        "id":newId++,
        "name":req.body.name,
        "gender" : req.body.gender,
        "image" : req.body.image
    }
    users.push(newUser);
    return res.status(200).json({
        "message" : "User successfully created",
        newUser
    })
});
//Random User
app.get("/api/users/randomuser",function(req,res){
    const randomIndex = Math.floor(Math.random()*users.length);
    return res.status(200).json(users[randomIndex]);
});

//Find by Id
app.get("/api/users/:id",function(req,res){
    var id = Number(req.params.id);
    var index = findIndex(id);
    if(index == -1){
        res.status(400).json({"message":"user not found"});
    }
    res.status(200).json(users[index]);
});

function findIndex(id){
    for(var i=0;i<users.length;i++){
        if(users[i].id == id)
            return i;
    }
    return -1;
}

//Update 
app.patch("/api/users/:id",function(req,res){
    var id = Number(req.params.id);
    var index = findIndex(id);
    if(index == -1){
        res.status(400).json({"message":"user not found"});
    }
    if(req.body.name){
        users[index].name = req.body.name;
    }
    if(req.body.gender){
        users[index].gender= req.body.gender;
    }
    if(req.body.image){
        users[index].image = req.body.image;
    }
    return res.status(200).json({
        "message" : "User updated successfully",
        "Updated user" : users[index]
    });
});

//Delete
app.delete("/api/users/:id",function(req,res){
    var id = Number(req.params.id);
    var index = findIndex(id);
    if(index == -1){
        res.status(400).json({"message":"User not found"});
    }
    const deletedUser = users[index];
    users.splice(index,1);
    return res.status(200).json({
        "message":"User deleted successfully",
        deletedUser
    });
});



app.listen(port,function(){
    console.log("Server is running on ports: http://localhost:"+port);
});

