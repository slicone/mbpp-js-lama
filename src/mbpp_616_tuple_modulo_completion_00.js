//Write a function which takes two arrays of the same length and performs the element wise modulo.
function tuple_modulo(test_tup1, test_tup2){
 
    // Check if the input is an array
    if (!Array.isArray(test_tup1) || !Array.isArray(test_tup2)) {
        throw new Error('Input must be an array');
    }
    // Check if the arrays have the same length
    if (test_tup1.length !== test_tup2.length) {
        throw new Error('Input arrays must have the same length');
    }
    // Perform element-wise modulo
    let result = [];
    for (let i = 0; i < test_tup1.length; i++) {
        result.push(test_tup1[i] % test_tup2[i]);
    }
    return result;
}
