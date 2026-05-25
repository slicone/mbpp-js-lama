//Write a function to find the maximum sum of increasing subsequence from prefix until ith index and also including a given kth element which is after i, i.e., k > i .
function max_sum_increasing_subseq(a, n, index, k){
 
    // Initialize a table to store the maximum sum of increasing subsequence ending at each index
    let dp = new Array(n+1).fill(0);
    // Initialize a table to store the maximum sum of increasing subsequence ending at each index k
    let dp2 = new Array(n+1).fill(0);
    // Initialize a variable to store the maximum sum of increasing subsequence ending at index k
    let max_sum = 0;
    // Initialize a variable to store the maximum sum of increasing subsequence ending at index k
    let max_sum2 = 0;
    // Iterate over the array from index 0 to n-1
    for(let i = 0; i < n; i++){
        // Update the maximum sum of increasing subsequence ending at index i
        dp[i] = Math.max(dp[i-1] + a[i], a[i]);
        // Update the maximum sum of increasing subsequence ending at index i k
        dp2[i] = Math.max(dp2[i-1] + a[i], a[i]+k);
        // Update the maximum sum of increasing subsequence ending at index i
        max_sum = Math.max(max_sum, dp[i]);
        // Update the maximum sum of increasing subsequence ending at index i k
        max_sum2 = Math.max(max_sum2, dp2[i]);
    }
    // Return the maximum sum of increasing subsequence ending at index k
    return max_sum2;
} 
