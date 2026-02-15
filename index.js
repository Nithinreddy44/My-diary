const express=require('express');
const cors=require('cors');
const bcrypt=require('bcrypt');

const app=express();

app.use(cors());
app.use(express.urlencoded({extended: true}));

app.get('/',(req, res)=>{
    console.log(req)
    res.status(200).json({message:'successful'})
})
app.post('/registeruser',(req,res)=>{
    res.status(200).json({message:'user registered'})
})
app.listen(3000,()=>{
    console.log('server started on port 3000!')
})

