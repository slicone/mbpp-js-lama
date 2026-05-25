//Write a function that takes in two arrays and performs mathematical division operation element-wise across the given arrays.
function division_elements(test_tup1, test_tup2){
 
    // Check if the input arrays have the same length
    if (test_tup1.length !== test_tup2.length) {
        throw new Error("The input arrays must have the same length.");
    }
    
    // Perform element-wise division
    let result = [];
    for (let i = 0; i < test_tup1.length; i++) {
        result.push(test_tup1[i] / test_tup2[i]);
    }
    
    return result;
}
