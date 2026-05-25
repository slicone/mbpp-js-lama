//Write a jsthon function to count the number of pairs whose sum is equal to ‘sum’. The funtion gets as input an array of numbers and the sum,
function get_pairs_count(arr, sum){
 
    // Sort the array in ascending order
    arr.sort(function(a,b){return a-b;});
    // Initialize two pointers, one at the start and one at the end of the array
    let left = 0;
    let right = arr.length - 1;
    let count = 0;
    while (left < right){
        // Calculate the sum of the elements at the current pointers
        let current_sum = arr[left] + arr[right];
        // If the current sum is equal to the sum, increment the count and move both pointers
        if (current_sum === sum){
            count++;
            left++; right--;
        }
        // If the current sum is less than the sum, move the left pointer to the right
        else if (current_sum < sum){
            left++;
        }
        // If the current sum is greater than the sum, move the right pointer to the left
        else{
            right--;
        }
    }
    return count;
}
