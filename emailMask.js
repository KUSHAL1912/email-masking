function maskEmail(email){
 let carat = email.indexOf('@');
 let domain = email.slice(carat+1,);
 let name = email.slice(0,carat);
 let newName = name.slice(1,-1);
  let newString ='';
  if(email.c('@')!=1){
    return 'Enter valid email'
  }
for(let i=0;i<=newName.length-1;i++){  
   newString +=newName[i].replace(newName[i],'*');
}
 return (email[0]  + newString+ email[carat-1] +'@'+domain) 
 
}
console.log(maskEmail("apple.pie@example.com"))
console.log(maskEmail("freecodecamp@example.com"))
console.log(maskEmail("info@test.dev"))
console.log(maskEmail("user@domain.org"))
console.log(maskEmail('email@@'))
