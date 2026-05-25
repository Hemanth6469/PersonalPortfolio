const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

/* Middleware */

app.use(cors());
app.use(express.json());

/* Import Model */

const Project = require("./models/Project");

/* MongoDB Connection */

mongoose.connect(
"mongodb://Hema_db_user:hema123@ac-tzdtbfz-shard-00-00.qwzc8ry.mongodb.net:27017,ac-tzdtbfz-shard-00-01.qwzc8ry.mongodb.net:27017,ac-tzdtbfz-shard-00-02.qwzc8ry.mongodb.net:27017/portfolioDB?ssl=true&replicaSet=atlas-iiwjxl-shard-0&authSource=admin&retryWrites=true&w=majority"
)

.then(() => {
    console.log("MongoDB Connected");
})

.catch((error) => {
    console.log(error);
});


/* Test Route */

app.get("/", (req, res) => {
    res.send("Backend Server Running");
});


/* Add Project */

app.post("/addProject", async (req, res) => {

    try {

        const newProject = new Project({

            title: req.body.title,
            description: req.body.description

        });

        await newProject.save();

        res.send("Project Added");

    }

    catch(error) {

        console.log(error);

    }

});


/* Get Projects */

app.get("/projects", async (req, res) => {

    try {

        const projects = await Project.find();

        res.json(projects);

    }

    catch(error) {

        console.log(error);

    }

});


/* Start Server */

app.listen(5000, () => {

    console.log("Server started on port 5000");

});