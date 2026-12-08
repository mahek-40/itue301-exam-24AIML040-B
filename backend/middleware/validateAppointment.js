const mongoose=require('mongoose');
const {TIME_SLOTS}=require('../constants/appointment');
module.exports=(req,res,next)=>{
  const {doctorId,date,timeSlot,visitType='in-person'}=req.body;
  if(!mongoose.isValidObjectId(doctorId)) return res.status(400).json({success:false,message:'Invalid doctorId'});
  if(!date || !/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(`${date}T00:00:00Z`))) return res.status(400).json({success:false,message:'Invalid date'});
  const parsed=new Date(`${date}T00:00:00Z`);
  const today=new Date(); today.setUTCHours(0,0,0,0);
  if(parsed<today) return res.status(400).json({success:false,message:'Appointment date cannot be in the past'});
  if(!TIME_SLOTS.includes(timeSlot)) return res.status(400).json({success:false,message:'Invalid time slot'});
  if(!['in-person','video'].includes(visitType)) return res.status(400).json({success:false,message:'Invalid visit type'});
  next();
};
