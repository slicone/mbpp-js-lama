//Write a jsthon function to reverse an array upto a given position.
function reverse_Array_Upto_K(input, k){
 
    if(k<0){ 
        return input; 
    }else{ 
        let left = 0; 
        let right = input.length-1; 
        while(left<right){ 
            let temp = input[left]; 
            input[left] = input[right]; 
            input[right] = temp; 
            left++; 
            right--; 
        } 
        return input; 
    } 
}
