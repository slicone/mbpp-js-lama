//Write a function that takes in two arrays and replaces the last element of the first array with the elements of the second array.
function replace_list(list1, list2){
 
    if (list1.length === 0 || list2.length === 0) {
        return list1;
    } else {
        list1[list1.length - 1] = list2;
        return list1;
    }
}
