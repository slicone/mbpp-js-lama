//Write a function to find the maximum difference between available pairs in the given array array.
function max_difference(test_list){
 
    // Sort the list in ascending order
    test_list.sort(function(a,b){return a-b;});
    // Initialize variables to store the minimum and maximum values
    var min = test_list[0];
    var max = test_list[0];
    // Initialize variables to store the minimum and maximum pairs
    var min_pair = 1;
    var max_pair = 1;
    // Iterate through the list
    for (var i = 1; i < test_list.length; i++) {
        // If the current element is greater than the minimum value, update the minimum value and pair
        if (test_list[i] > min) {
            min = test_list[i];
            min_pair = i;
        }
        // If the current element is less than the maximum value, update the maximum value and pair
        else if (test_list[i] < max) {
            max = test_list[i];
            max_pair = i;
        }
        // If the current element is equal to the minimum value, update the minimum pair
        else {
            min_pair = i;
            max_pair = i;
        }
    }
    // Return the maximum difference between available pairs
    return max_pair - min_pair;
}
