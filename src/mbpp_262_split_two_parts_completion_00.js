//Write a function that takes in an array and an integer L and splits the given array into two parts where the length of the first part of the array is L, and returns the resulting arrays in an array.
function split_two_parts(list1, L){
 
    let arr1 = list1.slice(0, L);
    let arr2 = list1.slice(L);
    return [arr1, arr2];
}
