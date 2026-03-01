const express = require("express");
const empRoutes=require('./routes/empRouter')
const loginRouter=require('./routes/loginRouter')
const routersArray=[empRoutes,loginRouter]
module.exports= routersArray;
