//Write a jsthon function to find the element that appears only once in a sorted array.
function search(arr){
 
    let count = {};
    for(let i=0;i<arr.length;i++){
        if(arr[i] in count){
            count[arr[i]]++;
        }else{
            count[arr[i]] = 1;
        }
    }
    for(let i=0;i<arr.length;i++){
        if(count[arr[i]] == 1){
            return arr[i];
        }
    }
    return null;
}