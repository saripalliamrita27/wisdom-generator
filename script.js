// Selecting elements from the DOM
const adviceDisplay = document.getElementById('advice-text');
const adviceBtn = document.getElementById('btn');

// Function to fetch data from the API
function getAdvice() {
    // API URL from documentation
    const apiURL = "https://api.adviceslip.com/advice";

    fetch(apiURL)
        .then(response => {
            return response.json();
        })
        .then(data => {
            // According to documentation, data object has a 'slip' property
            // which contains 'advice'
            adviceDisplay.innerText = data.slip.advice;
        })
        .catch(error => {
            adviceDisplay.innerText = "Oops! Something went wrong.";
            console.log("Error:", error);
        });
}

// Event listener to trigger function on click
adviceBtn.addEventListener('click', getAdvice);

// Call once on page load so it's not empty
getAdvice();