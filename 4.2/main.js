const phoneStrict = /^\+996(?:\s\d{3}){3}$/;
const phoneLoose  = /^\+996(?:[ -]?\d{3}){3}$/;

const samples = [
  "+996 700 123 456", 
  "+996700123456",    
  "+996-700-123-456", 
  "+996 700 123456",  
];

samples.forEach(s => {
  console.log(s, "strict:", phoneStrict.test(s), "loose:", phoneLoose.test(s));
});
