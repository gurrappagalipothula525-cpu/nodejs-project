const mongoose= require('mongoose')
 const employeeScheema = new mongoose.Schema({
    // name , phone,address,
    name:{
        type:String,
        required:true
    },
    phone:{
        type:Number,
        required:true,
    },
    email:{
        type:String,
        required:true,
    },
    address:{
        type:String,
    }
})
module.exports=mongoose.model('Employee',employeeScheema) 