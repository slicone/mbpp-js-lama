//Write a jsthon function to count the number of positive numbers in an array.
function pos_count(list){
 
    var count = 0; 
    for(var i = 0; i < list.length; i++){ 
        if(list[i] > 0){ 
            count++; 
        } 
    } 
    return count; 
}
