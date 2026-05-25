//Write a jsthon function to find the subarray having minimum length.
function Find_Min(lst){
  // lst is the array of numbers
    var min = Infinity;  // Initialize min with infinity
    var min_index = -1;  // Initialize min_index with -1
    for(var i = 0; i < lst.length; i++){
        for(var j = i + 1; j < lst.length; j++){
            if(lst[i] + lst[j] < min){
                min = lst[i] + lst[j];  // Update min
                min_index = i;  // Update min_index
            }
        }
    }
    return min_index;  // Return min_index
}
