import mongoose from "mongoose";

<<<<<<< HEAD
const projectSchema = new mongoose.Schema(
  {
    client: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
    title: { type: String, required: true },
    description: { type: String },
    budget: { type: Number },
    requiredSkills: { type: [String] },
    status: {
      type: String,
      enum: ["pending", "in-progress", "completed"],
      default: "pending",
    },
    deadline: { type: String },
  },
  { timestamps: true },
);

const projectModel = mongoose.model("projects", projectSchema);
=======
const projectSchema = new mongoose.Schema({
    client:{type:mongoose.Schema .Types.objectId, ref:"users"},
    title: {type: String, required:true},
    description: {type:String},
    budget : {type:Number},
    requiredSkills: {type:[String]},
    status:{
        type : String,
        enum: ["pending","in-progress","completed"],
        default: "pending",
    },
    deadline: {type:String},
    },
    {timestamps: true},
);

const projectModel = mongoose.model("projects",projectSchema)
>>>>>>> 388278c41405842bda592dfa327c6c1388a679d1

export default projectModel;