//Write a function to sum all amicable numbers from 1 to a specified number.
function amicable_numbers_sum(limit){
 
    let sum = 0;
    for(let i = 1; i <= limit; i++){
        let num = i;
        let j = 2;
        while(j <= num){
            if(num % j === 0){
                num = num / j;
                sum += num;
            } else {
                j++;
            }
        }
    }
    return sum;
}
