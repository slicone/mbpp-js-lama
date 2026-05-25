//Write a function to find the nth number in the newman conway sequence.
function sequence(n){
 
    if(n<0) return "Invalid input";
    else if(n==0) return 0;
    else if(n==1) return 1;
    else{
        let sequence = [0, 1];
        while(sequence.length < n){
            sequence.push(sequence[sequence.length-1] + sequence[sequence.length-2]);
        }
        return sequence[n-1];
    }
}
