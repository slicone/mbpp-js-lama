//Write a function to find sum and average of first n natural numbers.
function sum_average(number){
 
    let sum = 0;
    let count = 0;
    for(let i = 1; i <= number; i++){
        sum += i;
        count++;
    }
    let average = sum / count;
    return [sum, average];
}
