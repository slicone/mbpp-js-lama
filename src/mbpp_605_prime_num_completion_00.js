//Write a function to check if the given integer is a prime number.
function prime_num(num){
 
    if(num<2){ 
        return false; 
    }else{ 
        for(var i=2;i<=Math.sqrt(num);i++){ 
            if(num%i==0){ 
                return false; 
            } 
        } 
    } 
    return true; 
} 
