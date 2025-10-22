

import mongoose from "mongoose";

const user = new mongoose.Schema({
    todos :{
        type : String ,
        requried : true
    } ,
    createAt :{
        type : Date ,
        default : Date.now
    }
  
    
})

const userModel = mongoose.model("users" , user)


export default userModel