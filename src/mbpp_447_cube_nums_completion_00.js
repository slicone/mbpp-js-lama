//Write a function to find cubes of individual elements in an array.
function cube_nums(nums){
 
    let cubes = [];
    for(let num of nums){
        cubes.push(Math.pow(num,3));
    }
    return cubes;
}
