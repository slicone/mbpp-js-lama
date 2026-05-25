//Write a jsthon function to find the cube sum of first n even natural numbers.
function cube_Sum(n){
 
    let sum = 0; 
    for(let i = 0; i < n; i++){
        if(i % 2 === 0){
            sum += i * i * i;
        }
    }
    return sum;
}
