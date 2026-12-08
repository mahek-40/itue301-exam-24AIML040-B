const r=require('express').Router(), c=require('../controllers/authController'), wrap=require('../utils/asyncHandler');
r.post('/register',wrap(c.register)); r.post('/login',wrap(c.login)); module.exports=r;
