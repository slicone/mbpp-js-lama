//Write a function to check if all values are same in an object.
function check_value(dict, n){
 
    if(n>0){ 
        for(var i in dict){ 
            if(dict[i] !== dict[n]){ 
                return false; 
            } 
        } 
    } 
    return true; 
}