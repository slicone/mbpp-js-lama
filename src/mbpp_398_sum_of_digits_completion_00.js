//Write a function to compute the sum of digits of each number of a given array.
function sum_of_digits(nums){
 
    return nums.reduce((acc, num) => acc + sumDigits(num), 0);
}
