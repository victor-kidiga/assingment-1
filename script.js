// Asynchronous JavaScript Example
const API_URL = 'https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=temperature_2m,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m';

// access my button on the HTML side
const button = document.getElementById('fetch-weather');
const buttonTwo = document.getElementById('fetch-weather-two');

// using promise
buttonTwo.addEventListener('click', () => {
    fetch(API_URL)
        .then(response => {
            console.log("res", response);
        })
    });

// add event listener to the button
button.addEventListener('click', async () => {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            console.error('Error fetching weather data:');
            return;
        }
    console.log("res", response);
    const data = await response.json();
    console.log("Weather data", data);

    } catch (error) {
        console.error('Error fetching weather data:', error);
    }
})

// An example of a synchronous JavaScript code
console.log("Task 1: Start");

function longTask() {
    const start = Date.now();
    while (Date.now() - start < 3000) {
        // Simulates a 3-second delay
    }
    console.log("Task 2: Long task completed");
}

longTask();
console.log("Task 3: End");

// An example of an asynchronous JavaScript code
console.log("Task 1: Start");

setTimeout(() => {
    console.log("Task 2: Long task completed");
}, 3000);

console.log("Task 3: End");