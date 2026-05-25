//Write a function that takes an array and finds the maximum sum of a bitonic subsequence for the given array, where a sequence is bitonic if it is first increasing and then decreasing.
function max_sum(arr){
 //max_sum function
    let n = arr.length;
    let dp = new Array(n).fill(0);
    let prev = new Array(n).fill(0);
    let curr = new Array(n).fill(0);
    dp[0] = arr[0];
    prev[0] = arr[0];
    curr[0] = arr[0];
    for (let i = 1; i < n; i++) {
        if (i % 2 == 0) {
            dp[i] = Math.max(dp[i - 1] + arr[i], prev[i - 1] + arr[i]);
            prev[i] = Math.max(dp[i - 1], prev[i - 1]);
        } else {
            dp[i] = Math.max(dp[i - 1] + arr[i], curr[i - 1] + arr[i]);
            curr[i] = Math.max(dp[i - 1], curr[i - 1]);
        }
    }
    return Math.max(dp[n - 1], prev[n - 1]);
}