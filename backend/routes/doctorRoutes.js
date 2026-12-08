const r=require('express').Router(), c=require('../controllers/doctorController'), auth=require('../middleware/authGuard'), role=require('../middleware/authorize'), wrap=require('../utils/asyncHandler');
r.get('/',wrap(c.list)); r.patch('/:id',auth,role('doctor'),wrap(c.update)); module.exports=r;
