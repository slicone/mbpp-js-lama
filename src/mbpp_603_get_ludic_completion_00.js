//Write a function to get all lucid numbers smaller than or equal to a given integer.
function get_ludic(n){
 
    let lucid = [];
    for (let i = 1; i <= n; i++) {
        let is_lucid = true;
        for (let j = 1; j < i; j++) {
            if (i % j === 0) {
                is_lucid = false;
                break;
            }
        }
        if (is_lucid) {
            lucid.push(i);
        }
    }
    return lucid;
}
