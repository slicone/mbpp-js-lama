//Write a jsthon function to check whether the given number can be represented as sum of non-zero powers of 2 or not.
function is_Sum_Of_Powers_Of_Two(n){
 
    if(n<0){ 
        return false; 
    } 
    else if(n==0){ 
        return true; 
    } 
    else{ 
        let count=0; 
        while(n>0){ 
            if(n%2!=0){ 
                return false; 
            } 
            count++; 
            n=n/2; 
        } 
        return count==1; 
    } 
}