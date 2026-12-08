const r=require('express').Router(), c=require('../controllers/appointmentController'), auth=require('../middleware/authGuard'), role=require('../middleware/authorize'), validate=require('../middleware/validateAppointment'), wrap=require('../utils/asyncHandler');
r.post('/',auth,role('patient'),validate,wrap(c.book));
r.get('/my',auth,role('patient'),wrap(c.mine));
r.patch('/:id/cancel',auth,role('patient'),wrap(c.cancel));
r.patch('/:id/status',auth,role('doctor'),wrap(c.updateStatus)); module.exports=r;
