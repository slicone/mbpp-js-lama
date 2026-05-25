//Write a function that takes two arrays and returns true if they have at least one common element.
function common_element(list1, list2){
 
    // Check if the two lists have at least one common element
    return list1.some((element) => list2.includes(element));
}
