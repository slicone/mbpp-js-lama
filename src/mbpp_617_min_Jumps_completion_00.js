//Write a function to check for the number of jumps required of given length to reach a point of form (d, 0) from origin in a 2d plane.
function min_Jumps(steps, d){
 
    let jumps = 0;
    let curr_pos = 0;
    let curr_jumps = 0;
    while(curr_pos < steps){
        if(curr_pos + curr_jumps >= steps){
            return jumps + 1;
        }
        curr_jumps++;
        curr_pos += curr_jumps;
    }
    return jumps + 1;
}
