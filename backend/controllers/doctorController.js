const Doctor=require('../models/Doctor'), cache=require('../cache/doctorCache');
exports.list=async(req,res)=>{
  const cached=cache.get('doctors:all');
  if(cached){res.set('X-Cache','HIT');return res.json({success:true,data:cached});}
  const doctors=await Doctor.find().sort({name:1}).lean();
  cache.set('doctors:all',doctors);
  res.set('X-Cache','MISS'); res.json({success:true,data:doctors});
};
exports.update=async(req,res)=>{
  const allowed={};
  ['name','specialization','consultationFee','isAvailable'].forEach(k=>{if(req.body[k]!==undefined) allowed[k]=req.body[k];});
  const doctor=await Doctor.findByIdAndUpdate(req.params.id,allowed,{new:true,runValidators:true});
  if(!doctor) return res.status(404).json({success:false,message:'Doctor not found'});
  cache.del('doctors:all');
  res.json({success:true,data:doctor});
};
