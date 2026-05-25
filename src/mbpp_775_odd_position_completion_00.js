//Write a jsthon function to check whether every odd index contains odd numbers of a given array.
function odd_position(nums){
 
    for(var i = 0; i < nums.length; i++){
        if(nums[i] % 2 === 0){
            return false;
        }
    }
    return true;
}