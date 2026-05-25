//Write a jsthon function to find the difference between largest and smallest value in a given array.
function big_diff(nums){
 
    let min = nums[0];
    let max = nums[0];
    for(let i = 1; i < nums.length; i++){
        if(nums[i] > max){
            max = nums[i];
        }else if(nums[i] < min){
            min = nums[i];
        }
    }
    return max-min;
}