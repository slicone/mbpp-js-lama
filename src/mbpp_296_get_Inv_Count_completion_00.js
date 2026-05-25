//Write a jsthon function to count inversions in an array.
function get_Inv_Count(arr){
 
    let inversions = 0; 
    for(let i = 0; i < arr.length; i++){
        for(let j = i+1; j < arr.length; j++){
            if(arr[i] > arr[j]){
                inversions++; 
            }
        }
    }
    return inversions; 
}