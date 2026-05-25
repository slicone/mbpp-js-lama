//Write a function to check if a string represents an integer or not.
function check_integer(text){
 
    try{
        Number(text);
        return true;
    }catch{
        return false;
    }
}