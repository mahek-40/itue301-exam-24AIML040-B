const events=require('../events/appointmentEvents');
let registered=false;
function registerReminderListener(){
  if(registered) return;
  registered=true;
  events.on('appointment-booked', payload=>{
    const stamp=()=>new Date().toISOString();
    console.log(`[REMINDER] start ${stamp()} ${payload.appointmentNo}`);
    setTimeout(async()=>{
      try {
        console.log(`[REMINDER] done ${stamp()} SMS simulated for ${payload.appointmentNo} — ${payload.doctorName}, ${payload.date} ${payload.timeSlot}`);
      } catch(err) { console.error('[REMINDER] listener error',err.message); }
    },2000);
  });
}
module.exports=registerReminderListener;
