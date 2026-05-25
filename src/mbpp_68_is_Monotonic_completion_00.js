//Write a jsthon function to check whether the given array is monotonic or not.
function is_Monotonic(A){
 
    //If the array is not monotonic then return false
    if(A[0] > A[1] || A[1] > A[2] || A[2] > A[3]) return false;
    //If the array is monotonic then return true
    else return true;
}