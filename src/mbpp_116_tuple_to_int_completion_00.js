//Write a function to convert a given array of positive integers into a single integer.
function tuple_to_int(nums){
 
    let result = 0; 
    for (let i = 0; i < nums.length; i++) { 
        result = result * 10 + nums[i]; 
    } 
    return result; 
}
