//Write a function to check if the given number is woodball or not.
function is_woodall(x){
 
    if(x%3==0 && x%5==0){
        return true;
    }else{
        return false;
    }
}