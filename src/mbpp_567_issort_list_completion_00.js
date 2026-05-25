//Write a function to check whether a specified array is sorted or not.
function issort_list(list1){
 
    //Check if the list is sorted or not
    for(i=0; i<list1.length-1; i++){
        if(list1[i]>list1[i+1]){
            return false;
        }
    }
    return true;
}
