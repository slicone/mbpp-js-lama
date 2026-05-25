//Write a function to find maximum run of uppercase characters in the given string.
function max_run_uppercase(test_str){
 
    var max_run = 0; 
    var current_run = 0; 
    for(var i = 0; i < test_str.length; i++){ 
        if(test_str[i] >= 'A' && test_str[i] <= 'Z'){ 
            current_run++; 
        } else { 
            if(current_run > max_run) { 
                max_run = current_run; 
            } 
            current_run = 0; 
        } 
    } 
    if(current_run > max_run) { 
        max_run = current_run; 
    } 
    return max_run; 
} 
