//Write a function to check if the given arrays contain the k or not.
function check_K(test_tup, K){
 
    // Check if the length of the test_tup is equal to K
    if (test_tup.length !== K) {
        return false;
    }
    // Check if the test_tup contains the K
    for (let i = 0; i < K; i++) {
        if (test_tup.indexOf(i) === -1) {
            return false;
        }
    }
    return true;
}
