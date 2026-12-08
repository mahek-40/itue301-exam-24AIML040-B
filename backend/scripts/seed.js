require('dotenv').config();
const mongoose=require('mongoose'), Doctor=require('../models/Doctor');
(async()=>{
 try{
  await mongoose.connect(process.env.MONGO_URI||'mongodb://127.0.0.1:27017/medislot');
  const rows=[
   {name:'Dr. Aisha Mehta',specialization:'General Physician',consultationFee:500,isAvailable:true},
   {name:'Dr. Rohan Shah',specialization:'Cardiologist',consultationFee:900,isAvailable:true},
   {name:'Dr. Neha Patel',specialization:'Dermatologist',consultationFee:700,isAvailable:false}
  ];
  for(const d of rows) await Doctor.updateOne({name:d.name},{$set:d},{upsert:true});
  console.log('Seeded 3 doctors'); await mongoose.disconnect();
 }catch(e){console.error(e.message);process.exit(1);}
})();
