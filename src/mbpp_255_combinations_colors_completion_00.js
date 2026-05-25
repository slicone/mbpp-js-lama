//Write a function that takes in an array and length n, and generates all combinations (with repetition) of the elements of the array and returns an array with an array for each combination.
function combinations_colors(l, n){
 
    // Initialize an empty array to store the combinations
    let result = [];
    // Loop through all possible lengths from 0 to n
    for (let i = 0; i <= n; i++) {
        // Generate all combinations of length i using the array elements
        let combinations = getCombinations(l, i);
        // Add the combinations to the result array
        result = result.concat(combinations);
    }
    // Return the result array
    return result;
}
