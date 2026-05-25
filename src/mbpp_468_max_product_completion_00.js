//Write a function to find the maximum product formed by multiplying numbers of an increasing subsequence of that array.
function max_product(arr){
 
    let n = arr.length;
    let dp = new Array(n).fill(0);
    let max_so_far = 0;
    let min_so_far = 0;
    for (let i = 1; i < n; i++) {
        if (arr[i] < min_so_far) {
            min_so_far = arr[i];
        }
        dp[i] = Math.max(dp[i - 1] * arr[i], arr[i]);
        max_so_far = Math.max(max_so_far, dp[i - 1] * arr[i]);
    }
    return max_so_far;
}
