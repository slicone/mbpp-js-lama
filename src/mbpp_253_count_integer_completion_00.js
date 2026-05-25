//Write a jsthon function that returns the number of integer elements in a given array.
function count_integer(list1){
 
    var count = 0;
    for(var i = 0; i < list1.length; i++){
        if(Number.isInteger(list1[i])){
            count++;
        }
    }
    return count;
}
