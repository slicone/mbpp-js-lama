//Write a jsthon function to find the difference between the sum of cubes of the first n natural numbers and the sum of the first n natural numbers.
function difference(n){
 
    let sumCubes = 0;
    let sumN = 0;
    for(let i = 1; i <= n; i++){
        sumCubes += i ** 3;
        sumN += i;
    }
    return sumCubes - sumN;
}
