//Write a function to sort a given array of strings of numbers numerically. https://www.geeksforgeeks.org/jsthon-sort-numeric-strings-in-a-array/
function sort_numeric_strings(nums_str){
 // function to sort the array
    let nums = nums_str.split(' ');
    nums = nums.map(num => parseInt(num));
    nums.sort((a, b) => a - b);
    return nums;
}
