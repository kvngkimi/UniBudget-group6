function getMonthName(Month){
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]

    if (Month <=0 || Month > 12){
        return "Invalid Month";
    } else return months[Month - 1];


}

module.exports = getMonthName;