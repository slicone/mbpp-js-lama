//Write a jsthon function to find the first odd number in a given array of numbers.
function first_odd(nums){
 
    for(var i = 0; i < nums.length; i++){
        if(nums[i] % 2 !== 0){
            return nums[i];
        }
    }
    return null;
}
