//Write a function which returns nth catalan number.
function catalan_number(num){
 
    if(num==0 || num==1){
        return 1;
    }
    else{
        return (num*(num-1)/2);
    }
}
