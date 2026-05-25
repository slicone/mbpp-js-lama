//Write a function to toggle the case of all characters in a string.
function toggle_string(string){
 
    for(var i=0; i<string.length; i++){
        if(string[i].match(/[a-z]/i)){
            if(string[i].match(/[A-Z]/i)){
                string[i] = string[i].toUpperCase();
            } else {
                string[i] = string[i].toLowerCase();
            }
        } else {
            string[i] = string[i];
        }
    }
    return string;
} 
