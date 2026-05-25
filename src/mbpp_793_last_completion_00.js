//Write a jsthon function to find the last position of an element in a sorted array.
function last(arr, x){
 
    let l = 0, r = arr.length - 1;
    while(l <= r){ 
        let mid = Math.floor((l + r)/2);
        if(arr[mid] == x){ 
            return mid; 
        }else if(arr[mid] > x){ 
            r = mid - 1; 
        }else{ 
            l = mid + 1; 
        } 
    }
    return -1; 
} 
