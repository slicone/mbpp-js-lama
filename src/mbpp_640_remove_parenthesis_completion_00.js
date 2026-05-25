//Write a function to remove the parenthesis and what is inbetween them from a string.
function remove_parenthesis(items){
 
    let str = items;
    let count = 0;
    for(let i=0;i<str.length;i++){
        if(str[i] == '('){
            count++;
        }else if(str[i] == ')'){
            count--;
            if(count == 0){
                break;
            }
        }
    }
    let str1 = str.slice(0, i-1);
    let str2 = str.slice(i+1);
    return str1+str2;
}
