//Write a function to count the number of occurence of the string 'std' in a given string.
function count_occurance(s){
 
    var count = 0; 
    for(var i=0;i<s.length;i++){ 
        if(s[i]=='s' && s[i+1]=='t' && s[i+2]=='d'){ 
            count++; 
        } 
    } 
    return count; 
} 
