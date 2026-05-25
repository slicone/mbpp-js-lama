//Write a function to check if given array contains no duplicates.
function check_distinct(test_tup){
 
    return new Set(test_tup).size === test_tup.length;
}
