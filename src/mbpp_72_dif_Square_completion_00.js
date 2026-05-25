//Write a jsthon function to check whether the given number can be represented as the difference of two squares or not.
function dif_Square(n){
 
    if(n<0){ 
        return false; 
    }
    if(n==0 || n==1){ 
        return true; 
    }
    for(var i=2;i<=Math.sqrt(n);i++){
        if((n-i*i)%2==0){ 
            return false; 
        }
    }
    return true;
}
