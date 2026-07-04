

const timeElement = document.getElementById("time");
const dateElement = document.getElementById("date");
const dayElement = document.getElementById("day");


const dayNames = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
];

const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
];

function addLeadingZero(number) {
    // If the number is less than 10, add a "0" in front of it
    if (number < 10) {
          return "0" + number;
    }
    
        return number.toString();
}


function updateClock() {

    
    const currentDate = new Date();

    
 let hours = currentDate.getHours();       
    const minutes = currentDate.getMinutes(); 

    const seconds = currentDate.getSeconds(); 


    let meridiem = "AM";
    if (hours >= 12) {
        meridiem = "PM";
    }

    
    
    if (hours === 0) {
        
        hours = 12;
    } else if (hours > 12) {
        
        hours = hours - 12;
    }
    
    const hoursText = addLeadingZero(hours);
    const minutesText = addLeadingZero(minutes);
    const secondsText = addLeadingZero(seconds);

    
    const timeString = hoursText + ":" + minutesText + ":" + secondsText + " " + meridiem;

     const dayIndex = currentDate.getDay();       
    const dayName = dayNames[dayIndex];         

    
    const dayOfMonth = currentDate.getDate();      
    const monthIndex = currentDate.getMonth();     
    const monthName = monthNames[monthIndex];      
    const year = currentDate.getFullYear();         

    const dateString = monthName + " " + dayOfMonth + ", " + year;

   
    timeElement.textContent = timeString;
    dateElement.textContent = dateString;
    dayElement.textContent = dayName;
}


updateClock();


setInterval(updateClock, 1000);
