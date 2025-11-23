// app.js

require('dotenv').config();
const express = require('express');
const app= express();
const path = require('path');
const port = process.env.PORT || 8080;
const mongoose=require('mongoose');
const UserLogin=require('./users.js');
const passport=require('./auth.js')
const session=require('express-session');

app.set('views',path.join(__dirname,'views'));
app.set('view engine','ejs');
app.use(express.urlencoded({extended:true}));
app.use(session({
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: false
}));

const localAuthMiddleware=passport.authenticate('local',{failureredirect: '/login'});
app.use(passport.session());

class Entry{
    constructor(username,password,email,phone){
        this.username=username;
        this.password=password;
        this.email=email;
        this.phone=phone;
    }
}

async function connectDB(){
    await mongoose.connect(process.env.MONGO_URL);
    mongoose.connect(process.env.MONGO_URL)

}

app.get('/users',(req,res)=>{
    res.send('Home Page');
})

app.get('/users/login',(req,res)=>{
    res.render('login.ejs');
})

app.get('/users/view',async(req,res)=>{
    res.render('view.ejs',{user:req.user});
})

app.get('/users/signup',(req,res)=>{
    res.render('signup.ejs')
})

app.post('/users/login',localAuthMiddleware,(req,res)=>{
    const redirectTo=req.session.returnTo || '/users/view';
    delete req.session.returnTo;
    res.redirect(redirectTo);
})

app.post('/users/signup',async(req,res)=>{
    const {username,password,email,phone}=req.body;
    const newEntry=new Entry(username,password,email,phone);
    await UserLogin.insertOne(newEntry);
    console.log('Entry done');
    res.redirect('/users');
})

connectDB()
.then(()=>{
    console.log('Database Connected')
    app.listen(port,()=>{
        console.log(`Connected to port ${port}`);
    })
}).catch((err)=>{
    console.log(err);
})

// app.js (main file)