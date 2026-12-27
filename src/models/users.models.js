import mongoose,{Schema} from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new Schema({
    avatar:{
        type:{
            url:String,
            localpath:String,
        },
        default:{
            url:"https://placehold.co/200x200/png",
            localpath:""
        }

    },
    username:{
        type:String,
        required:true,
        unique:true,
        trim:true,
        lowercase:true,
        index:true

    },
    email:{
        type:String,
        required:true,
        lowercase:true,
        unique:true,
        trim:true
    },
    password:{
        type:String,
        required:[  true,"Password is required"],
    },
    fullName:{
        type:String,
        trim:true,
    },
    isEmailVerified:{
        type:Boolean,
        default:false
    },
    refreshToken:{
        type:String
    },
    forgotPasswordToken:{
        type:String
    },
    forgotPasswordExpiry:{
        type:Date
    },
    emailVerificationToken:{
        type:String
    },
    emailVerificationExpiry:{
        type:Date
    }
},{
    timestamps:true
})

userSchema.pre("save", async function(next){
    if(!this.isModified("password")) return next();

    this.password =await bcrypt.hash(this.password , 10);
    next()
})


export const User = mongoose.model('User',userSchema);