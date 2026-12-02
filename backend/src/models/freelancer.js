import mongoose from "mongoose"
import mangoose from "mongoose"

const freelancerSchema = mongoose.Schema({
    user: {type:mangoose.Schema.Types.ObjectId,ref:"users"},
    bio : {type: String },
    skills: {type: [String],default:[]},
    hourlyRate:{type: Number},
    experience : {type: String},
    projects : {type:[{link: String, details }],default:[]},
    profilePic: String,
    resume:String,
},
{timestamps:true},

)

const freelancerModel = mangoose.model("freelancers",freelancerSchema)
export default freelancerModel;