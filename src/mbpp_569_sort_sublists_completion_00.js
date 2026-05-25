//Write a function to sort each subarray of strings in a given array of arrays.
function sort_sublists(list1){
 
    // Loop through each sublist in the list
    for (let i = 0; i < list1.length; i++) {
        // Loop through each string in the sublist
        for (let j = 0; j < list1[i].length; j++) {
            // Sort the string
            list1[i][j] = list1[i][j].split('').sort().join('');
        }
    }
    return list1;
}
