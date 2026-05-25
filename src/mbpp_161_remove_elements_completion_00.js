//Write a function to remove all elements from a given array present in another array.
function remove_elements(list1, list2){
 
    // Convert the second list to a set for efficient lookups
    let set2 = new Set(list2);
    // Use filter() to create a new array with elements present in list1 but not in list2
    let result = list1.filter(element => !set2.has(element));
    return result;
}
