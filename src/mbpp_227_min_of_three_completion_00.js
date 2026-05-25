//Write a function to find minimum of three numbers.
function min_of_three(a, b, c){
 
    if(a<b && a<c){
        return a;
    }else if(b<a && b<c){
        return b;
    }else{
        return c;
    }
}