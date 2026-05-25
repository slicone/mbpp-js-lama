//Write a function to find the longest common subsequence for the given three string sequence. https://www.geeksforgeeks.org/lcs-longest-common-subsequence-three-strings/
function lcs_of_three(X, Y, Z){
 
    var m = X.length, n = Y.length, o = Z.length;
    var dp = new Array(m+1).fill(0).map(function (a) { return new Array(n+1).fill(0).map(function (b) { return new Array(o+1).fill(0); }); });
    for (var i = 0; i <= m; i++) {
        for (var j = 0; j <= n; j++) {
            for (var k = 0; k <= o; k++) {
                if (i == 0 || j == 0 || k == 0) {
                    dp[i][j][k] = 0;
                } else if (X[i-1] == Y[j-1] && X[i-1] == Z[k-1]) {
                    dp[i][j][k] = dp[i-1][j-1][k-1] + 1;
                } else {
                    dp[i][j][k] = Math.max(dp[i-1][j][k], dp[i][j-1][k], dp[i][j][k-1]);
                }
            }
        }
    }
    var lcs = "";
    var i = m, j = n, k = o;
    while (i > 0 && j > 0 && k > 0) {
        if (X[i-1] == Y[j-1] && X[i-1] == Z[k-1]) {
            lcs = X[i-1] + lcs;
            i--;
            j--;
            k--;
        } else if (dp[i-1][j][k] > dp[i][j-1][k] && dp[i-1][j][k] > dp[i][j][k-1]) {
            i--;
        } else if (dp[i-1][j][k] > dp[i][j][k-1]) {
            i--;
        } else {
            j--;
        }
    }
    return lcs;
}
