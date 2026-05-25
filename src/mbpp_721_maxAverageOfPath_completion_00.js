//Given a square matrix of size N*N given as an array of arrays, where each cell is associated with a specific cost. A path is defined as a specific sequence of cells that starts from the top-left cell move only right or down and ends on bottom right cell. We want to find a path with the maximum average over all existing paths. Average is computed as total cost divided by the number of cells visited in the path.
function maxAverageOfPath(cost){
 
    let n = cost.length;
    let dp = new Array(n).fill(0).map(() => new Array(n).fill(0));
    let max = new Array(n).fill(0).map(() => new Array(n).fill(0));
    let prev = new Array(n).fill(0).map(() => new Array(n).fill(0));
    let prev2 = new Array(n).fill(0).map(() => new Array(n).fill(0));
    let dp2 = new Array(n).fill(0).map(() => new Array(n).fill(0));
    let prev3 = new Array(n).fill(0).map(() => new Array(n).fill(0));
    let prev4 = new Array(n).fill(0).map(() => new Array(n).fill(0));

    // Initialize dp and max arrays
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            dp[i][j] = cost[i][j];
            max[i][j] = cost[i][j];
        }
    }

    // Fill dp array
    for (let i = 1; i < n; i++) {
        for (let j = 1; j < n; j++) {
            dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]) + cost[i][j];
            max[i][j] = Math.max(max[i-1][j], max[i][j-1], dp[i][j]);
        }
    }

    // Fill prev2, prev3, and prev4 arrays
    for (let i = n - 2; i >= 0; i--) {
        for (let j = n - 2; j >= 0; j--) {
            prev2[i][j] = Math.max(dp[i+1][j], dp[i][j+1]) + cost[i][j];
            prev3[i][j] = Math.max(dp[i+1][j], dp[i][j+1]) + cost[i][j];
            prev4[i][j] = Math.max(dp[i+1][j], dp[i][j+1]) + cost[i][j];
        }
    }

    // Find maximum average
    let maxAverage = 0;
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            maxAverage = Math.max(maxAverage, max[i][j] / (i + j));
        }
    }

    return maxAverage;
}