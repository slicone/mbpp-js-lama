//Write a function to find the second smallest number in an array.
function second_smallest(numbers){
 
    if(numbers.length < 2){ 
        throw new Error("Array must have at least two elements"); 
    }
    let min = numbers[0]; 
    let max = numbers[0]; 
    for(let i = 1; i < numbers.length; i++){ 
        if(numbers[i] < min){ 
            min = numbers[i]; 
        } 
        if(numbers[i] > max){ 
            max = numbers[i]; 
        } 
    } 
    let secondMin = min; 
    for(let i = 0; i < numbers.length; i++){ 
        if(numbers[i] == min){ 
            secondMin = numbers[i]; 
            break; 
        } 
    } 
    return secondMin; 
} 
