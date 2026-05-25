//Write a jsthon function to check whether all the characters are same or not.
function all_Characters_Same(s){
 
    if(s.length == 0){ 
        return true; 
    }
    else{
        let first_char = s[0];
        let last_char = s[s.length - 1];
        if(first_char == last_char){
            return true;
        }
        else{
            return false;
        }
    }
}