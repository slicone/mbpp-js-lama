//Write a jsthon function to find the first repeated character in a given string.
function first_repeated_char(str1){
 
    let map = new Map();
    for(let i=0;i<str1.length;i++){
        if(map.has(str1[i])){
            return str1[i];
        }
        else{
            map.set(str1[i],1);
        }
    }
    return null;
}