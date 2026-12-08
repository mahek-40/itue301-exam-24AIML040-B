require('dotenv').config();
const express=require('express'), cors=require('cors'), connectDB=require('./config/db');
const requestLogger=require('./middleware/requestLogger'), errorHandler=require('./middleware/errors');
const registerReminder=require('./listeners/reminderListener');
const app=express();
app.use(cors({origin:process.env.CLIENT_URL||'http://localhost:5173'}));
app.use(express.json()); app.use(requestLogger);
app.get('/api/health',(req,res)=>res.json({success:true,message:'MediSlot API is running'}));
app.use('/api/v1/auth',require('./routes/authRoutes'));
app.use('/api/v1/doctors',require('./routes/doctorRoutes'));
app.use('/api/v1/appointments',require('./routes/appointmentRoutes'));
app.use((req,res)=>res.status(404).json({success:false,message:'Route not found'}));
app.use(errorHandler);
const PORT=process.env.PORT||5000;
if(require.main===module){
  registerReminder();
  connectDB().then(()=>app.listen(PORT,()=>console.log(`[API] listening on ${PORT}`)))
    .catch(err=>{console.error('[DB] connection failed:',err.message);process.exit(1);});
}
module.exports=app;
