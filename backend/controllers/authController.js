const User=require('../models/User'), bcrypt=require('bcryptjs'), tokenFor=require('../utils/token');
exports.register=async(req,res)=>{
  const {name,email,password,phone}=req.body;
  if(!name||!email||!password) return res.status(400).json({success:false,message:'Name, email and password are required'});
  if(phone && !/^\d{10}$/.test(phone)) return res.status(400).json({success:false,message:'Phone must contain 10 digits'});
  const exists=await User.findOne({email:email.toLowerCase()});
  if(exists) return res.status(409).json({success:false,message:'Email is already registered'});
  const user=await User.create({name,email,password:await bcrypt.hash(password,12),phone,role:'patient'});
  res.status(201).json({success:true,data:{user:{id:user._id,name:user.name,email:user.email,role:user.role},token:tokenFor(user)}});
};
exports.login=async(req,res)=>{
  const {email,password}=req.body;
  const user=await User.findOne({email:(email||'').toLowerCase()}).select('+password');
  if(!user || !await bcrypt.compare(password||'',user.password)) return res.status(401).json({success:false,message:'Invalid email or password'});
  res.json({success:true,data:{user:{id:user._id,name:user.name,email:user.email,role:user.role},token:tokenFor(user)}});
};
