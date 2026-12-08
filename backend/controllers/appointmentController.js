const Appointment=require('../models/Appointment'), Doctor=require('../models/Doctor');
const events=require('../events/appointmentEvents');
const {NEXT_STATUS}=require('../constants/appointment');
const makeNo=()=>`MS${Date.now()}${Math.floor(1000+Math.random()*9000)}`;
exports.book=async(req,res)=>{
  const {doctorId,date,timeSlot,visitType='in-person'}=req.body;
  const doctor=await Doctor.findById(doctorId);
  if(!doctor || !doctor.isAvailable) return res.status(400).json({success:false,message:'Doctor does not exist or is unavailable'});
  const day=new Date(`${date}T00:00:00.000Z`);
  const conflict=await Appointment.findOne({doctorId,date:day,timeSlot,status:{$ne:'cancelled'}});
  if(conflict) return res.status(409).json({success:false,message:'This doctor already has an appointment in the selected slot'});
  const fee=visitType==='video'?Math.round(doctor.consultationFee*.8):doctor.consultationFee;
  const appointment=await Appointment.create({appointmentNo:makeNo(),patientId:req.user.id,doctorId,date:day,timeSlot,visitType,fee});
  events.emit('appointment-booked',{appointmentNo:appointment.appointmentNo,doctorName:doctor.name,date,timeSlot});
  res.status(201).json({success:true,message:'Appointment booked successfully',data:appointment});
};
exports.mine=async(req,res)=>{
  const appointments=await Appointment.find({patientId:req.user.id}).populate('doctorId','name specialization').sort({date:-1,createdAt:-1});
  res.json({success:true,data:appointments});
};
exports.cancel=async(req,res)=>{
  const appt=await Appointment.findById(req.params.id);
  if(!appt) return res.status(404).json({success:false,message:'Appointment not found'});
  if(appt.patientId.toString()!==req.user.id) return res.status(403).json({success:false,message:'You cannot cancel another patient appointment'});
  if(appt.status!=='booked') return res.status(400).json({success:false,message:'Only booked appointments can be cancelled'});
  appt.status='cancelled'; await appt.save();
  await appt.populate('doctorId','name specialization');
  res.json({success:true,data:appt});
};
exports.updateStatus=async(req,res)=>{
  const {status}=req.body;
  const appt=await Appointment.findById(req.params.id);
  if(!appt) return res.status(404).json({success:false,message:'Appointment not found'});
  if(NEXT_STATUS[appt.status]!==status) return res.status(400).json({success:false,message:'Invalid status progression'});
  appt.status=status; await appt.save();
  res.json({success:true,data:appt});
};
