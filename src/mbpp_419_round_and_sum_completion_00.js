//Write a function to round every number of a given array of numbers and print the total sum multiplied by the length of the array.
function round_and_sum(list1){
 
    let sum = 0;
    for(let i = 0; i < list1.length; i++){
        sum += Math.round(list1[i]);
    }
    console.log(sum * list1.length);
}