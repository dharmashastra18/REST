const express = require("express");
const Task = require("./models/Task");
const app = express();
const path = require("path");
const mongoose = require('mongoose');
const methodOverride = require("method-override");


app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));
app.set("view engine","views");
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(methodOverride("_method"));



// getting-started.js
main().catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

app.get("/new",(req,res) => {
    res.render("form.ejs");
})

//new Task
app.post("/",async(req,res) => {

    let {title,description,priority} = req.body;
    let task = new Task();
    task.title = title;
    task.description = description;
    task.priority = priority;

    await task
        .save()
        .then((data) => console.log(data));
    res.redirect("/");
})

app.get("/",async(req,res) => {
    let tasks  = await Task.find();
    res.render("index.ejs",{tasks});
})


app.delete("/:id",async(req,res) => {
    let {id} = req.params;
    let data = await Task.findByIdAndDelete(id);
    res.redirect("/");
})

app.put("/:id/edit",async(req,res) => {
    let {id} = req.params;
    let task = await Task.findById(id);
    res.render("edit.ejs",{task});
})

app.put("/:id",async(req,res) => {
    let {id} = req.params;
    let {title,description,priority} = req.body;
    let task = await Task.findByIdAndUpdate(id,{
        "title":title,
        "description":description,
        "priority":priority
    });

    res.redirect("/");
})

app.listen(3000,()=>{
    console.log("app started listening");   
})