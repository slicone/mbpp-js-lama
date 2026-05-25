//Write a jsthon function to interchange the first and last element in a given array.
function swap_List(newList){
 
    if(newList.length>1){ 
        let temp = newList[0]; 
        newList[0] = newList[newList.length-1]; 
        newList[newList.length-1] = temp; 
    } 
    return newList; 
}
