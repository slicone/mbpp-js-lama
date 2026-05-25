//Write a function that returns integers x and y that satisfy ax + by = n as an array, or return undefined if no solution exists.
function find_solution(a, b, n){
 
    // Check if the equation has a solution
    if (a === 0) {
        if (n % b === 0) {
            return [n / b, n / b];
        } else {
            return undefined;
        }
    }
    // Check if the equation has a solution
    if (b === 0) {
        if (n % a === 0) {
            return [n / a, n / a];
        } else {
            return undefined;
        }
    }
    // Check if the equation has a solution
    if (a * b === n) {
        return [n / a, n / b];
    }
    // Check if the equation has a solution
    if (a * b > n) {
        return undefined;
    }
    // Check if the equation has a solution
    if (a === 1 && b === 1) {
        return [n, n];
    }
    // Check if the equation has a solution
    if (a === -1 && b === -1) {
        return [-n, -n];
    }
    // Check if the equation has a solution
    if (a === 0 && b === 0) {
        return [0, 0];
    }
    // Check if the equation has a solution
    if (a === 0 && n % b !== 0) {
        return undefined;
    }
    if (b === 0 && n % a !== 0) {
        return undefined;
    }
    // Check if the equation has a solution
    if (a === 0 && n % a === 0) {
        return [0, n / a];
    }
    if (b === 0 && n % b === 0) {
        return [n / b, 0];
    }
    // Check if the equation has a solution
    if (a === 0 && n % a === 0) {
        return [0, n / a];
    }
    // Check if the equation has a solution
    if (b === 0 && n % b === 0) {
        return [n / b, 0];
    }
    // Check if the equation has a solution
    if (a === 0 && n % a === 0) {
        return [0, n / a];
    }
    // Check if the equation has a solution
    if (b === 0 && n % b === 0) {
        return [n / b, 0];
    }
    // Check if the equation has a solution
    if (a === 0 && n % a === 0) {
        return [0, n / a];
    }
    // Check if the equation has a solution
    if (b === 0 && n % b === 0) {
        return [n / b, 0];
    }
    // Check if the equation has a solution
    if (a === 0 && n % a === 0) {
        return [0, n / a];
    }
    // Check if the equation has a solution
    if (b === 0 && n % b === 0) {
        return [n / b, 0];
    }
    // Check if the equation has a solution
    if (a === 0 && n % a === 0) {
        return [0, n / a];
    }
    // Check if the equation has a solution
    if (b === 0 && n % b === 0) {
        return [n / b, 0];
    }
    // Check if the equation has a solution
    if (a === 0 && n % a === 0) {
        return [0, n / a];
    }
    // Check if the equation has a solution
    if (b === 0 && n % b === 0) {
        return [n / b, 0];
    }
    // Check if the equation has a solution
    if (a === 0 && n % a === 0) {
        return [0, n / a];
    }
    // Check if the equation has a solution
    if (b === 0 && n % b === 0) {
        return [n / b, 0];
    }
    // Check if the equation has a solution
    if (a === 0 && n % a === 0) {
        return [0, n / a];
    }
    // Check if the equation has a solution
    if (b === 0 && n % b === 0) {
        return [n / b, 0];
   