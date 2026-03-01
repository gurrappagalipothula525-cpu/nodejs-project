const express=require('express')
const router=express.Router()
const employeeCtl= require('../controler/loginController')

// get, put/patch ,post,delete
// router.post("/employee/add-emp",employeeCtl.createEmployee)
router.get("/employee/getAllEmp/:name",employeeCtl.getLoginUserValid)
module.exports=router;