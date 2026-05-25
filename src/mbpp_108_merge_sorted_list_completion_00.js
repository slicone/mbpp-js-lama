//Write a function to merge three arrays into a single sorted array.
function merge_sorted_list(num1, num2, num3){
 
    let merged = [num1, num2, num3];
    merged.sort((a, b) => a - b);
    return merged;
}
