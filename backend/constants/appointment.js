const TIME_SLOTS = ['09:00','09:30','10:00','10:30','11:00','11:30','12:00','12:30'];
const STATUSES = ['booked','checked-in','in-consultation','completed','cancelled'];
const NEXT_STATUS = { booked:'checked-in', 'checked-in':'in-consultation', 'in-consultation':'completed' };
module.exports = { TIME_SLOTS, STATUSES, NEXT_STATUS };
