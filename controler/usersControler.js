const User= require('../models/Users')
const createUser= async (req,res)=>{
    try{
        const {userName,password,email}=req.body
        const user = new User({userName,password,email})
      await user.save();
        res.status(201).json(user)
    }catch(error){
        console.log(error)
        res.status(501).json({message:"Server error"})
    }

}
const getEUsersDetails =async (req,res)=>{
    try{
        // const {name,phone,email,address}=req.body
        const user = await User.find();
        // await employee.find()
        res.status(201).json(user)

    }catch(err){
        res.status(501).json({message:"Server error"})
        console.log(err)
    }
}
const getUser= async(req,res)=>{
    console.log("request id ====",req.params.id)
    try{
      const user= await User.findById(req.params.id)
      res.status(201).json(user)
    }catch(error){
        res.status(501).json({Message:"serever Erroe"})
        console.log(error)
    }

}
const updateUser = async (req,res)=>{
    console.log("request id ====",req.params.id)
    try{
        const {userName,password,email}=req.body
       const user= await User.findByIdAndUpdate(req.params.id,{userName,password,email})
       if(!user){
        return res.status(204).json({Message:"employee not found"})
       }
       res.status(201).json(user)
    }catch(error){
        res.status(501).json({Message:"serever Erroe"})
        console.log(error)
    }
}
// const deleteEmployee =async (req , res)=>{
//     try{
//         const employee= await Employee.findByIdAndDelete(req.params.id)
//         res.status(204).send();
//     }catch(error){
//         res.status(501).json({Message:"serever Erroe"})
//         console.log(error)
//     }
// }
module.exports={createUser,getUser,getemployee,updateEmployee,deleteEmployee}