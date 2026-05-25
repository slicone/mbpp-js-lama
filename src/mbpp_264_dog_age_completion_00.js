//Write a function to calculate a dog's age in dog's years.
function dog_age(h_age){
 
    // If the dog is less than 1 year old, return 0
    if (h_age < 1) return 0;
    // If the dog is 1 year old, return 1
    else if (h_age == 1) return 1;
    // If the dog is more than 1 year old, calculate the age in dog's years
    else {
        let years = h_age - 1;
        return years;
    }
}
