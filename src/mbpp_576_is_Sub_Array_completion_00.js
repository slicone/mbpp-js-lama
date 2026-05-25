//Write a jsthon function to check whether an array is subarray of another or not.
function is_Sub_Array(A, B){
 
    //Check if array B is a sub array of array A
    for(var i=0; i<A.length; i++){
        if(A[i] == B[i]){
            //If the array B is a sub array of array A then return true
            return true;
        }
    }
    //If the array B is not a sub array of array A then return false
    return false;
}
