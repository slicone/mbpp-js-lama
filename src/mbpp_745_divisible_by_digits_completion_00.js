//Write a function to find numbers within a given range from startnum ti endnum where every number is divisible by every digit it contains. https://www.w3resource.com/jsthon-exercises/lambda/jsthon-lambda-exercise-24.php
function divisible_by_digits(startnum, endnum){
 
    return Array.from({length: 10}, (x) => x.toString()).filter((x) => x === startnum || x === endnum).reduce((acc, x) => acc + x, 0);
}
