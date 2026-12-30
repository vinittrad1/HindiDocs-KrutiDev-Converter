const assert=require('node:assert/strict'), c=require('./converter.js')
const examples={'ख्याल':'[;ky','विद्यालय':'fo|ky;','भारत':'Hkkjr','कार्यालय':'dk;kZy;','हिन्दी':'fgUnh'}
for(const [h,k] of Object.entries(examples)){assert.equal(c.encode(h),k);assert.equal(c.decode(k),h)}
for(const s of ['','प्रधानाचार्य','शिक्षा','इण्टर','गाजीपुर','कक्षा','परीक्षा','छात्रवृत्ति','प्रार्थना','नमस्ते','दिनांक','निर्माण','कर्मचारी','हिंदी','राजकीय सिटी इण्टर कालेज गाजीपुर'])assert.equal(c.decode(c.encode(s)),s)
assert.equal(c.encode('भारत NMMS'),'Hkkjr NMMS')
console.log('26 checks passed')
