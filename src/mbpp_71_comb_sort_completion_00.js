//Write a function to sort an array of elements.
function comb_sort(nums){
 
    let gap = nums.length;
    let step = 1;
    while (gap != 1) {
        gap = Math.floor(gap / step);
        step = Math.floor(gap / 1.3);
    }
    return nums;
}
