//Write a jsthon function to find a pair with highest product from a given array of integers.
function max_Product(arr){
 
    let max = -Infinity;
    let min = Infinity;
    let res = -Infinity;
    for(let i = 0; i < arr.length; i++){
        for(let j = i + 1; j < arr.length; j++){
            let temp = arr[i] * arr[j];
            if(temp > max){
                max = temp;
                res = arr[i] * arr[j];
            }
            if(temp < min){
                min = temp;
            }
        }
    }
    return res;
}