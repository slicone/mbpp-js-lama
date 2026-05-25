//Write a jsthon function to find the sum of non-repeated elements in a given array.
function find_sum(arr){
 
    let map = new Map();
    for(let i=0;i<arr.length;i++){
        if(map.has(arr[i])){
            map.set(arr[i],map.get(arr[i]) + 1);
        }else{
            map.set(arr[i],1);
        }
    }
    let sum = 0;
    for(let i=0;i<arr.length;i++){
        if(map.get(arr[i]) == 1){
            sum = sum + arr[i];
        }
    }
    return sum;
}