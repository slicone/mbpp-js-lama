//Write a function to check if each element of second array is smaller than its corresponding element in the first array.
function check_smaller(test_tup1, test_tup2){
 
    for(let i = 0; i < test_tup1.length; i++){
        if(test_tup1[i] > test_tup2[i]){
            return false;
        }
    }
    return true;
}
