//Write a jsthon function takes in an integer and check whether the frequency of each digit in the integer is less than or equal to the digit itself.
function validate(n){
 
    let map = new Map();
    for(let i=0;i<n;i++){
        let num = n%10;
        if(map.has(num)){
            map.set(num,map.get(num)+1);
        }else{
            map.set(num,1);
        }
    }
    for(let i=0;i<10;i++){
        if(map.get(i) > i){
            return false;
        }
    }
    return true;
}