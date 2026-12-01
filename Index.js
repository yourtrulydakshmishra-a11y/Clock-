document.getElementById("hours").innerHTML = "03";
document.getElementById("minutes").innerHTML = "42";
document.getElementById("seconds").innerHTML = "59";

function  updateClock(){
    const now = new Date(); 

    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

document.getElementById("hours").innerHTML = hours.toString().padStart(2, "0");
document.getElementById("minutes").innerHTML = minutes.toString().padStart(2, "0");
document.getElementById("seconds").innerHTML = seconds.toString().padStart(2, "0");
}

// Start the clock and save the interval so it can be stopped.
let clockInterval = setInterval(updateClock, 1000);

function stopButton(){
    clearInterval(clockInterval);
}

function startButton(){
    clearInterval(clockInterval);
    updateClock();
    clockInterval = setInterval(updateClock, 1000);
}

