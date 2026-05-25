//Write a function to check if the given expression is balanced or not. https://www.geeksforgeeks.org/check-for-balanced-parentheses-in-an-expression/
function check_expression(exp){
 
    let stack = [];
    for(let i=0; i<exp.length; i++){
        if(exp[i] == '('){
            stack.push(exp[i]);
        }
        else if(exp[i] == ')'){
            if(stack.length == 0){
                return false;
            }
            stack.pop();
        }
    }
    return stack.length == 0;
}
