//Write a function to check whether the given number is undulating or not.
function is_undulating(n){
 
    //Check if the number is odd or even
    if(n%2==0){
        //If the number is even, it is undulating
        return true;
    }else{
        //If the number is odd, it is not undulating
        return false;
    }
}