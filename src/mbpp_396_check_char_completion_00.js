//Write a function to check whether the given string starts and ends with the same character or not.
function check_char(string){
 
    if(string.length<2){ 
        return false; 
    }
    if(string[0]!=string[string.length-1]){ 
        return false; 
    }
    return true; 
}