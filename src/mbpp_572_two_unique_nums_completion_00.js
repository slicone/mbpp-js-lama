//Write a jsthon function to remove duplicate numbers from a given number of arrays.
function two_unique_nums(nums){
 
    //Create a set to store unique numbers
    let unique_nums = new Set();
    //Create an array to store the result
    let result = [];
    //Loop through each array
    for(let i = 0; i < nums.length; i++){
        //Loop through each number in the array
        for(let j = 0; j < nums[i].length; j++){
            //Add the number to the set
            unique_nums.add(nums[i][j]);
        }
    }
    //Convert the set to an array and return it
    return Array.from(unique_nums);
}
