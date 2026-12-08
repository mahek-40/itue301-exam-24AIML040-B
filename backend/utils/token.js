const jwt=require('jsonwebtoken');
module.exports=(user)=>jwt.sign({id:user._id.toString(),role:user.role},process.env.JWT_SECRET,{expiresIn:process.env.JWT_EXPIRES_IN||'1h'});
