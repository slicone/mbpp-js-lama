//Write a function to sort a given matrix in ascending order according to the sum of its rows.
function sort_matrix(M){
 
    // Initialize an empty array to store the rows of the matrix
    let rows = [];
    // Iterate over each row in the matrix
    for (let i = 0; i < M.length; i++) {
        // Push the row into the array
        rows.push(M[i]);
    }
    // Sort the array of rows
    rows.sort(function(a, b) {
        // Calculate the sum of the rows
        let sumA = a.reduce((acc, curr) => acc + curr, 0);
        let sumB = b.reduce((acc, curr) => acc + curr, 0);
        // Compare the sums
        return sumA - sumB;
    });
    // Initialize an empty array to store the sorted rows
    let sorted_rows = [];
    // Iterate over each row in the sorted array
    for (let i = 0; i < rows.length; i++) {
        // Push the row into the sorted array
        sorted_rows.push(rows[i]);
    }
    // Initialize an empty array to store the sorted matrix
    let sorted_matrix = [];
    // Iterate over each row in the sorted array
    for (let i = 0; i < sorted_rows.length; i++) {
        // Push the row into the sorted matrix
        sorted_matrix.push(sorted_rows[i]);
    }
    // Return the sorted matrix
    return sorted_matrix;
}
