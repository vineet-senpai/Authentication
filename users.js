const mongoose=require('mongoose');
const bcrypt=require('bcrypt');

const userSchema=new mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true,
    },password:{
        type:String,
        required:true,
    },email:{
        type:String,
        required:true,
    },phone:{
        type:Number,
        required:true,
        unique:true,
    },
})

userSchema.pre('save',async function(next){
    const person=this;
    if(!person.isModified('password')){return;}
    try{
        const salt=await bcrypt.genSalt(10);
        const hashedPassword=await bcrypt.hash(person.password,salt);
        person.password=hashedPassword;
    }catch(err){
        throw err;
    }
})

userSchema.methods.compare=async function(password){
    try{
        const isMatch=await bcrypt.compare(password,this.password);
        return isMatch;
    }catch(err){
        throw err;
    }
}

const UserLogin=mongoose.model('UserLogin',userSchema);
module.exports=UserLogin;

//user.js (for schemas)