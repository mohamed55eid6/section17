//3
function isNumeric(str) {
  return /^[0-9]+$/.test(str);
}

console.log(isNumeric("123456")); // true  
console.log(isNumeric("123abc")); // false  
console.log(isNumeric("")); // false  

//4
function extractEmails(text) {
  const pattern = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g;
  const matches = text.match(pattern);
  return matches || [];
}

const sample = "تواصل معنا على support@example.com أو sales@website.org للحصول على المعلومات.";
console.log(extractEmails(sample));

//5
function hasPhoneNumber(str) {
  const phonePattern = /\b\d{10}\b/;
  return phonePattern.test(str);
}
console.log(hasPhoneNumber("اتصل على 0123456789 الآن")); // true  
console.log(hasPhoneNumber("رقمي: 123-456-7890")); // false باستخدام هذا النمط  

//8
function normalizeSpaces(str) {
  return str.replace(/\s+/g, ' ').trim();
}

const messy = "هذا   نص     به   عدة   فراغات   ";
console.log(normalizeSpaces(messy));




