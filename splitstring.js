function lengthoflastword(s) {
    let length=0
    for (let i = s.length -1; i >=0; i--) {
        if (s[i] !== ' ') {
            length++
            
        }else if (length > 0) {
break            
        }
        
        
    }
    return length;    
}
console.log(lengthoflastword("hello world"));
console.log(lengthoflastword("fly me to the moon "));
