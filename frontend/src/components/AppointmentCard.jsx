const colours={booked:'blue','checked-in':'teal','in-consultation':'orange',completed:'green',cancelled:'grey'};
export default function AppointmentCard({appointmentNo,doctorName,date,timeSlot,visitType,status,fee,onCancel}){
 const d=new Date(date);const formatted=Number.isNaN(d.getTime())?'—':`${String(d.getUTCDate()).padStart(2,'0')}/${String(d.getUTCMonth()+1).padStart(2,'0')}/${d.getUTCFullYear()}`;
 return <article className="appointment"><div className="appt-top"><span className="appt-no">{appointmentNo}</span><span className={`badge ${colours[status]||'grey'}`}>{status}</span></div><h3>{doctorName||'Doctor'}</h3><div className="details"><span>📅 {formatted}</span><span>◷ {timeSlot}</span><span>₹{fee}</span>{visitType==='video'&&<span className="video">VIDEO</span>}</div>{status==='booked'&&<button className="danger small" onClick={()=>onCancel?.(appointmentNo)}>Cancel appointment</button>}</article>;
}
