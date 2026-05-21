function validateAmount(amount) {
    if (typeof amount !== "number" || isNaN(amount) || amount <= 0) {
        return false;
    }

    const decimalPart = amount.toString().split(".")[1];
    return !decimalPart || decimalPart.length <= 2;
}

function validateTitle(title) {
    if (typeof title !== "string") {
        return false;
    }

    return title.length > 0 && title.length <= 20;
}

module.exports = { validateAmount, validateTitle };