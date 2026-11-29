// const {DateTime}= require('luxon')
import { DateTime } from 'luxon';
const result = DateTime.now().
setZone("Asia/Karachi").
minus({ weeks: 1 }).
endOf("day").toISO();
console.log(DateTime.now().setZone("Asia/tokyo").toISO())