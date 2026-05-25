//Write a function to perform index wise multiplication of array elements in the given two arrays.
function index_multiplication(test_tup1, test_tup2){
 
    let result = [];
    for(let i = 0; i < test_tup1.length; i++){
        result.push(test_tup1[i] * test_tup2[i]);
    }
    return result;
}
