// Task 1 : Task Management App - 120 mins - In live Session
// This covers React fundamentals, API design, state management, database modelling, validation, and clean code.
// Create REST APIs
// Store data in memory
// Endpoints:  
// GET /tasks
// POST /tasks
// PATCH /tasks/:id
// DELETE /tasks/:id
// Task model
// {
//   "id":1,
//   "title":"Learn React",
//   "status":"todo",
//   "priority":"high",
//   "createdAt":""
// }
// Frontend (React)
// Display task list
// Create task
// Mark complete
// Delete task
// Filter by status
// Sort by priority or date
// Bonus
// Search
// Optimistic updates
// Loading states
// Error handling

import express from "express";
import cors from "cors";
const app=express();
app.use(cors());
app.use(express.json());

let tasks=[
    {
  "id":1,
  "title":"Learn React",
  "status":"todo",
  "priority":"high",
  "createdAt":""
}
];
let nextId = 2;

const TaskService = {

getAll(){
    return tasks;
},
create(title,status="pending",priority="medium"){
const task = {
    id:nextId++,
    title,
    status,
    priority,
    createdAt: new Date().toISOString(),
}
tasks.push(task);
return task;
},

update(id,fields){
    const task = tasks.find((t)=>t.id==id);
    if(!task)return null;

    const {title,status,priority} = fields;
    if(title)task.title=title;
    if(status)task.status=status;
    if(priority)task.priority=priority;

    return task;
},

 delete(id){
   const index = tasks.findIndex((t)=>t.id==id);
   if(index===-1)return false;
   tasks.splice(index,1 );
   return true;

}
}

app.get("/tasks",(req,res)=>{
    res.status(200).json(TaskService.getAll());
});

app.post("/task",(req,res)=>{
 const {title,status,priority} = req.body;
 if(!title) return res.status(400).json({error:"title is required"});
 const task = TaskService.create(title,status,priority);
 res.status(201).json(task);
});

app.patch("/task/:id",(req,res)=>{
 const task = TaskService.update(parseInt(req.params.id),req.body);
 if(!task) return res.status(404).json({error:"task not found"});
 res.status(200).json(task);
});

app.delete("/task/:id",(req,res)=>{
 const deleted = TaskService.delete(parseInt(req.params.id));
 if(!deleted) return res.status(404).json({error:"task not found"});
 res.status(200).json({message:"task deleted"});
});
app.listen(5000,()=>{
    console.log("server running");
});