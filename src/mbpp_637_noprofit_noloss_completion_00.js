//Write a function to check whether the given amount has no profit and no loss
function noprofit_noloss(actual_cost, sale_amount){
 
    if(actual_cost < sale_amount){
        return "No profit";
    } else if(actual_cost > sale_amount){
        return "No loss";
    } else {
        return "No change";
    }
}
