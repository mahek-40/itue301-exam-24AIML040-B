module.exports=(err,req,res,next)=>{
  if(res.headersSent) return next(err);
  if(err.name==='ValidationError') return res.status(400).json({success:false,message:'Validation failed'});
  if(err.code===11000) return res.status(409).json({success:false,message:'A record with this value already exists'});
  if(err.name==='CastError') return res.status(400).json({success:false,message:'Invalid identifier'});
  console.error('[ERROR]',err.message);
  res.status(err.statusCode||500).json({success:false,message:err.statusCode?err.message:'Internal server error'});
};
