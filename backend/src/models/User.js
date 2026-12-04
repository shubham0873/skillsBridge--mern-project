import mongoose from "mongoose";

<<<<<<< HEAD
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["client", "freelancer", "admin"],
      required: true,
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

const userModel = mongoose.model("users", userSchema);

export default userModel;
=======
const userSchema = new mongoose.Schema({
    name :{type: String, required: true},
    email:{ type : String,unique:true , required:true},
    password: {type: String, required: true},
    role: {type:String,enum:["client","freelancer","admin"] },
    isActive :{type: Boolean,default: true},

},
{timesstamps:true},

);
 
const userModel = mongoose.model("users",userSchema)

export default userModel;
>>>>>>> 388278c41405842bda592dfa327c6c1388a679d1
