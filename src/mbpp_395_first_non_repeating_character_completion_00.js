//Write a jsthon function to find the first non-repeated character in a given string.
function first_non_repeating_character(str1){
 
    let map = new Map();
    for(let i=0; i<str1.length; i++){
        if(map.has(str1[i])){
            map.set(str1[i], map.get(str1[i]) + 1);
        }else{
            map.set(str1[i], 1);
        }
    }
    for(let i=0; i<str1.length; i++){
        if(map.get(str1[i]) == 1){
            return str1[i];
        }
    }
    return null;
}