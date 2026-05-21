function validateAmount(amount) {
    if (typeof amount !== "number" || isNaN(amount)){
        return false;
    } 

    if (amount <= 0){
        return false;
    } 

    const decimalPart = amount.toString().split(".")[1];
    if (decimalPart && decimalPart.length > 2){
        return false;
    } 
    return true;
}

function validateTitle(title) {
    if (typeof title !== "string"){
        return false;
    } 

    if (title.length === 0 || title.length > 20){
        return false;
    } 
    return true;
}

module.exports = { validateAmount, validateTitle };