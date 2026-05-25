//Write a function that takes in two arrays and subtracts the elements of the first array by the elements of the second array with the same index.
function substract_elements(test_tup1, test_tup2){
 
    let result = [];
    for(let i = 0; i < test_tup1.length; i++){
        result.push(test_tup1[i] - test_tup2[i]);
    }
    return result;
}
