//Write a jsthon function to check if the elements of a given array are unique or not.
function all_unique(test_list){
 
    return new Set(test_list).size === test_list.length;
}
