//Write a jsthon function which takes an array and returns an array with the same elements, but the k'th element removed.
function remove_kth_element(list1, L){
 
    //Check if k is within the bounds of the list
    if(L.length > 0 && L[0] < L.length - 1){
        //Remove the k'th element
        L.splice(L.indexOf(L[0]), 1);
    }
    return L;
}
