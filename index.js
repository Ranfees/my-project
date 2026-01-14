const express=require('express')
require('dotenv').config()
const app = express()

app.use(express.urlencoded())
app.use(express.json())
app.set('view engine','ejs')

const connectDB=require('./config/db')
const User = require('./models/User')

app.get('/',(req,res)=>{
    return res.render('login')
})

app.post('/login',(req,res)=>{
    console.log(req.body.email)
    return res.render('home')
})

app.listen(process.env.PORT,async()=>{
await connectDB();
})