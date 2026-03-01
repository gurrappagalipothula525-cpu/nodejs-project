const Employee= require('../models/Employee')
const createEmployee= async (req,res)=>{
    try{
        const {name,phone,email,address}=req.body
        const employee = new Employee({
            name,phone,email,address
        })
    //    alert(employee)
      await employee.save();
        res.status(201).json(employee)
    }catch(error){
        console.log(error)
        res.status(501).json({message:"Server error"})
    }

}
const getEmployeeDetails =async (req,res)=>{
    try{
        // const {name,phone,email,address}=req.body
        const employee = await Employee.find();
        res.status(201).json(employee)
    }catch(err){
        res.status(501).json({message:"Server error"})
        console.log(err)
    }
}
const getemployee= async(req,res)=>{
    console.log("request id ====",req.params.id)
    try{
      const employee= await Employee.findById(req.params.id)
      res.status(201).json(employee)
    }catch(error){
        res.status(501).json({Message:"serever Erroe"})
        console.log(error)
    }

}
const updateEmployee = async (req,res)=>{
    console.log("request id ====",req.params.id)
    try{
        const {name,phone,email,address}=req.body
       const employee= await Employee.findByIdAndUpdate(req.params.id,{name,phone,email,address})
       if(!employee){
        return res.status(204).json({Message:"employee not found"})
       }
       res.status(201).json(employee)
    }catch(error){
        res.status(501).json({Message:"serever Erroe"})
        console.log(error)
    }
}
const deleteEmployee =async (req , res)=>{
    try{
        const employee= await Employee.findByIdAndDelete(req.params.id)
        res.status(204).send();
    }catch(error){
        res.status(501).json({Message:"serever Erroe"})
        console.log(error)
    }
}
module.exports={createEmployee,getEmployeeDetails,getemployee,updateEmployee,deleteEmployee}