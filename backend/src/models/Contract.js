import mongoose from "mongoose";

const contractSchema = new mongoose.Schema(
<<<<<<< HEAD
  {
    freelancer: { type: mongoose.Schema.Types.ObjectId, ref: "freelancers" },
    client: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
    proposal: { type: mongoose.Schema.Types.ObjectId, ref: "proposals" },
    aggredAmount: { type: Number },
    status: { type: String, enum: ["active", "completed", "cancelled"] },
  },
  { timestamps: true },
);
const contractModel = mongoose.model("contracts", contractSchema);

export default contractModel;
=======
    {
    freelancer : {type:mongoose.Schema.Types.ObjectId,ref: "freelancers"},
    client : {type:mongoose.Schema.Types.ObjectId,ref: "users"},
    proposal : {type:mongoose.Schema.Types.ObjectId,ref: "proposals"},
    aggredAmount :{type: Number},
    status : {type: String,enum:["active", "completed","cancelled"]},
},{timeseries:true}
);
const contractModel = mongoose.model("contracts",contractSchema);


export default contractModel;
>>>>>>> 388278c41405842bda592dfa327c6c1388a679d1
