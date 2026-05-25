//Write a jsthon function to check whether every even index contains even numbers of a given array.
function even_position(nums){
 
    for(let i=0; i<nums.length; i++){
        if(i%2!=0){
            return false;
        }
    }
    return true;
}
