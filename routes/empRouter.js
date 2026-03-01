const express=require('express')
const router=express.Router()
const employeeCtl= require('../controler/employeeCtl')
const employeeModel=require('../models/Employee')

// get, put/patch ,post,delete
router.post("/employee/add-emp",employeeCtl.createEmployee)
router.get("/employee/getAllEmp/",employeeCtl.getEmployeeDetails)
router.get("/employee/getEmployee/:id",employeeCtl.getemployee)
router.put("/employee/updateEmployee/:id",employeeCtl.updateEmployee)
router.delete("/employee/deleteEmployee/:id",employeeCtl.deleteEmployee)
module.exports=router;