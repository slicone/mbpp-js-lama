//Write a function to perform the mathematical bitwise xor operation across the given arrays.
function bitwise_xor(test_tup1, test_tup2){
 
    let xor_result = 0;
    for(let i = 0; i < test_tup1.length; i++){
        xor_result = xor_result ^ test_tup1[i];
        xor_result = xor_result ^ test_tup2[i];
    }
    return xor_result;
}
