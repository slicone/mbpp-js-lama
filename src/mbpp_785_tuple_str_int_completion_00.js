//Write a function to convert array string to integer array.
function tuple_str_int(test_str){
 
    //Split the string into an array of strings
    var str_list = test_str.split(',');
    //Convert each string to an integer and store in an array
    var int_list = str_list.map(function(str){ return parseInt(str); });
    //Return the array of integers
    return int_list;
}
