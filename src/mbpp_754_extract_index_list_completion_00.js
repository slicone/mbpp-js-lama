//We say that an element is common for arrays l1, l2, l3 if it appears in all three arrays under the same index. Write a function to find common elements from three arrays. The function should return an array.
function extract_index_list(l1, l2, l3){
 
    var index_list = [];
    for(var i = 0; i < l1.length; i++){
        if(l1[i] == l2[i] && l1[i] == l3[i]){
            index_list.push(i);
        }
    }
    return index_list;
}
