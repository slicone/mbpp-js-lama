//Write a jsthon function to find the next perfect square greater than a given number.
function next_Perfect_Square(N){
 
    let i = 1;
    let j = 1;
    while(true){
        let temp = i*i;
        if(temp > N){
            break;
        }
        i++;
    }
    while(true){
        let temp = j*j;
        if(temp > N){
            break;
        }
        j++;
    }
    return Math.sqrt(temp);
}
