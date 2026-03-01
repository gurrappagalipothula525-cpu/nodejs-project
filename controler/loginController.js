const Employee= require('../models/Employee')
const getLoginUserValid =async (req,res)=>{
    try{
        // const {name,phone,email,address}=req.body
        const employee = await Employee.find();
        let iStatus=-1;
        // await employee.find()
        employee.forEach((emp)=>{
            
            if(emp.name == req.params.name){
                console.log(emp.name , req.params.name)
                return res.status(201).json(employee)
            }else{
                return res.status(204).json({Message:"employee not found"})
            }
        })
        
        console.log(iStatus)

    }catch(err){
        res.status(501).json({message:"Server error"})
        console.log(err)
    }
}
module.exports={getLoginUserValid}