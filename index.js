import express from "express";
import cors from "cors";

const app=express();
app.use(express.json());
app.use(cors());

const port=8081;

let todoItems=["A","b","C"];
app.get("/",(req,res)=>{
   return res.json({
    success:true,
    massage:"Welcome to my first server !!!!!!!!!!!"
   })
})

app.get("/health",(req,res)=>{
    return res.json({
        success:true,
        massege:"Server is healthy"
    })
})

app.get("/hi",(req,res)=>{
    res.send("hii")
    console.log("o");
})

app.get("/todos",(req,res)=>{
    return res.json({
        success:true,
        data:todoItems,  
        massage:"todo list"
    })
})

app.post("/todos",(req,res)=>{
    const {todoItem}=req.body;
    if(!todoItem){
        return res.json({
            success:false,
            data:"item required"
        })
    }
    todoItems.push(todoItem)

    return res.json({
        success:true,
        data:todoItems,
        massage:"item added"
    })
})

app.delete("/todos",(req,res)=>{
    const {todoItem}=req.body;
    const index=todoItems.indexOf(todoItem);

    if(index==-1){
        return res.json({
            success:false,
            data:("To do item not found")
        })
    }else{
        todoItems.splice(index,1);
        return res.json({
            success:true,
            data:"Deleted successfully"
        })
    }



})

// update method
app.put("/todos",(req,res)=>{
    const {oldItem,newItem}=req.body;
    const oldItemIndex=todoItems.indexOf(oldItem);
    if(oldItemIndex==-1){
        res.json({
            success:false,
            data:"old item not found"
        })
    }else{
        todoItems[oldItemIndex]=newItem;
            res.json({
                success:true,
                data:"todo item updates successfuly"
            })
        }
})

app.listen(port,()=>{
    console.log("oooo");
})
