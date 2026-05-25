//Write a function that returns the array in an array of arrays whose sum of elements is the highest.
function max_sum_list(lists){
 
    //sort the list of lists based on the sum of elements in each sublist
    lists.sort((a, b) => a.reduce((sum, x) => sum + x, 0) - b.reduce((sum, x) => sum + x, 0));
    //return the first sublist
    return lists[0];
}
