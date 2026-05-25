//Write a jsthon function to find the element of an array having maximum length.
function Find_Max(lst){
 
    let max = lst[0];
    let max_index = 0;
    for(let i = 1; i < lst.length; i++){
        if(lst[i] > max){
            max = lst[i];
            max_index = i;
        }
    }
    return [max,max_index];
}
