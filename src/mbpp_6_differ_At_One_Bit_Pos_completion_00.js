//Write a jsthon function to check whether the two numbers differ at one bit position only or not.
function differ_At_One_Bit_Pos(a, b){
 
    let diff = 0;
    for(let i = 0; i < 32; i++){
        if((a & (1 << i)) !== (b & (1 << i))){
            diff++;
        }
    }
    return diff;
}
