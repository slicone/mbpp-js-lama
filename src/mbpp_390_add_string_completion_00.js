//Write a function to apply a given format string to all of the elements in an array.
function add_string(list_, string){
 
    // Loop through each element in the list
    for (var i = 0; i < list_.length; i++) {
        // Apply the format string to the current element
        list_[i] = string.replace(/{(\d+)}/g, function(match, p1) { return list_[i][p1]; });
    }
    return list_;
}