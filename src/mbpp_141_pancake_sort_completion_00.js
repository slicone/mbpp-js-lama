//Write a function to sort an array of elements.
function pancake_sort(nums){
 
    let n = nums.length;
    for (let i = n - 1; i > 0; i--) {
        let max_idx = i;
        for (let j = 0; j < i; j++) {
            if (nums[j] > nums[max_idx]) {
                max_idx = j;
            }
        }
        if (max_idx != i) {
            let temp = nums[i];
            nums[i] = nums[max_idx];
            nums[max_idx] = temp;
        }
    }
    return nums;
}
