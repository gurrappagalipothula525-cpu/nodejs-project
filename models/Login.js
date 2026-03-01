const mongooes=require('mongoose')

const loginScheema= new mongooes.Schema({
    
    userName:{
        required:true,
        type:String
    },
    password:{
        required:true,
        type:String
    },
    companyCode:{
        required:true,
        type:String,
        default:"101"
    }
})
module.exports=mongooes.model("Login",loginScheema)