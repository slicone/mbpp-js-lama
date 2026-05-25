//Write a jsthon function to find the sum of the largest and smallest value in a given array.
function big_sum(nums){
 //returns the sum of the largest and smallest value in the array
    if (nums.length == 0) return 0;
    if (nums.length == 1) return nums[0];
    if (nums.length == 2) return Math.max(nums[0], nums[1]);
    return Math.max(nums[0], nums[nums.length - 1]) + Math.min(nums[0], nums[nums.length - 1]);
}
