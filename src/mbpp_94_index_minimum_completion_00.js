//Given an array of arrays, write a function that returns the first value of the array with the smallest second value.
function index_minimum(test_list){
 
    //Check if the list is empty
    if(test_list.length == 0){
        return null;
    }
    //Find the minimum value in the list
    var min = test_list[0][1];
    //Find the index of the minimum value
    var min_index = 0;
    for(var i = 1; i < test_list.length; i++){
        if(test_list[i][1] < min){
            min = test_list[i][1];
            min_index = i;
        }
    }
    //Return the first value of the array with the smallest second value
    return test_list[min_index][0];
}
