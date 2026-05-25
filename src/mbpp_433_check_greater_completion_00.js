//Write a function to check whether the entered number is greater than the elements of the given array.
function check_greater(arr, number){
 
    //Check if the number is greater than all elements in the array
    for(let i=0; i<arr.length; i++){
        if(number <= arr[i]){
            return false;
        }
    }
    return true;
}
