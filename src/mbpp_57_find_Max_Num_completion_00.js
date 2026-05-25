//Write a jsthon function to find the largest number that can be formed with the given array of digits.
function find_Max_Num(arr){
 
    // Sort the array in descending order
    arr.sort((a,b)=>b-a);
    // Initialize the result with the first element of the array
    let result = arr[0];
    // Iterate through the array starting from the second element
    for(let i=1;i<arr.length;i++){
        // Convert the current element and the last element of the result to string
        let str1 = arr[i].toString();
        let str2 = result.toString();
        // If the current element is greater than the last element of the result, update the result
        if(parseInt(str1) > parseInt(str2)){
            result = arr[i];
        }
    }
    return result;
}
