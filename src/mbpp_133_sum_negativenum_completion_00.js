//Write a function to calculate the sum of the negative numbers of a given array of numbers.
function sum_negativenum(nums){
 
    let sum = 0;
    for(let i = 0; i < nums.length; i++){
        if(nums[i] < 0){
            sum += nums[i];
        }
    }
    return sum;
}
