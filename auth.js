const UserLogin=require('./users')
const passport=require('passport');
const LocalStrategy=require('passport-local').Strategy;
const mongoose=require('mongoose');


passport.use(new LocalStrategy(async function(username,password,done){
    let user=await UserLogin.findOne({username});
    try{
        if(!user){done(null,false,{message:"No user found"})}
        const passwordMatch=await user.compare(password);
        if(passwordMatch){
            done(null,user);
        }else{
            done(null,false,{message:"Password doesn't match"})
        }
    }catch(err){
        return done(err);
    }
}))

// Session maintaining
passport.serializeUser((user, done) => {
    done(null, user._id);     // store only user ID in session
});

passport.deserializeUser(async (id, done) => {
    try {
        const user = await UserLogin.findById(id);
        done(null, user);     // attach user to req.user
    } catch (err) {
        done(err, null);
    }
});

module.exports=passport;;

//auth.js (for passport)