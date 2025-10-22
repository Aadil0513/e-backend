import mongoose from "mongoose";
import express from "express";
import cors from "cors";

import userModel from "./model/userSchema.js";

const URI = `mongodb+srv://hadi:aadil05@cluster0.k4jo45b.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors());

// body parser

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose
  .connect(URI)
  .then(() => console.log("mongoDB connected"))
  .catch((error) => console.log("error".error.message));

// create Api
app.post("/createUser", async (req, res) => {
  try {
    const body = req.body;
    const respone = await userModel.create(body);

    res.json({
      message: "Todo created!",
    });
  } catch (error) {
    res.json({
      message: error.message || "some thing went wrong",
    });
  }
});

// get data Api 
app.get("/fetchUsers", async (req, res) => {
  try {
    const body = req.body;
    const response = await userModel.find();

    res.json({
      message: "Data fetched!",
      response
    });
  } catch (error) {
    res.json({
      message: error.message || "some thing went wrong",
    });
  }
});


// update data Api 
app.put("/updateUser/:id", async (req, res) => {
  try {
    const body = req.body;
    const userId = req.params.id
    const respone = await userModel.findByIdAndUpdate(userId , body ,{new: true});

    res.json({
      message: "update user!",
      respone
    });
  } catch (error) {
    res.json({
      message: error.error || "some thing went wrong",
    });
  }
});


// delete api data 
app.delete("/deleteUser", async (req, res) => {
  try {
    const userId = req.query.id

    const respone = await userModel.findByIdAndDelete(userId);
 
    res.json({
      message: "user delete !",
      userId
    
    });
  } catch (error) {
    res.json({
      message: error.message || "some thing went wrong",
    });
  }
});



// 🧹 delete all todos
app.delete("/deleteAll", async (req, res) => {
  try {
    
    const result = await userModel.deleteMany({});
    res.json({
      message: "All todos deleted!",
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message || "Something went wrong",
    });
  }
});



app.listen(PORT, () =>
  console.log(`server is running on port http://localhost/${PORT}`)
);
