//Write a jsthon function to check whether the given two integers have opposite sign or not.
function opposite_Signs(x, y){
 
    if(x > 0 && y > 0){ 
        return false; 
    } else if(x < 0 && y < 0){ 
        return false; 
    } else { 
        return true; 
    } 
} 
