//Write a jsthon function to find the average of cubes of first n natural numbers.
function find_Average_Of_Cube(n){
 
    let sum = 0;
    for(let i = 1; i <= n; i++){
        sum += i ** 3;
    }
    return sum / n;
}