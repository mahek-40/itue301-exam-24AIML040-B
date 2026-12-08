const test=require('node:test'), assert=require('node:assert/strict');
const {TIME_SLOTS,NEXT_STATUS}=require('../constants/appointment');
test('all eight time slots are available',()=>assert.equal(TIME_SLOTS.length,8));
test('doctor status progression is strictly sequential',()=>{
 assert.equal(NEXT_STATUS.booked,'checked-in');
 assert.equal(NEXT_STATUS['checked-in'],'in-consultation');
 assert.equal(NEXT_STATUS['in-consultation'],'completed');
 assert.equal(NEXT_STATUS.completed,undefined);
});
