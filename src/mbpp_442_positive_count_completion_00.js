//Write a function to find the ration of positive numbers in an array of integers.
function positive_count(nums){
 
    let count = 0;
    for(let i = 0; i < nums.length; i++){
        if(nums[i] > 0){
            count++;
        }
    }
    return count;
}
