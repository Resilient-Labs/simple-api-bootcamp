// document.getElementById("button").addEventListener('click', getFact);

// function getFact() {
//   const url = 'https://pokefacts.vercel.app/';  // API endpoint for a random cat fact
  
//   fetch(url)
//     .then(res => res.json())
//     .then(data => {
//       console.log(data);  // Check if you receive the correct data
//       document.getElementById('responseText').innerText = data[0];  // Display the cat fact
//     })
//     .catch(err => {
//       console.error('Error:', err);
//       document.getElementById('responseText').innerText = "Oops! Something went wrong.";
//     });
// }
document.getElementById("button").addEventListener('click', getFact);

function getFact() {
  const url = 'https://pokefacts.vercel.app/';  // API endpoint for a random fact
  
  fetch(url)
    .then(res => res.json())  // Parse the response as JSON
    .then(data => {
      console.log(data);  // Log the entire response to check its structure

      if (data && Array.isArray(data.data) && data.data.length > 0) {
        // If 'data' is an object and 'data.data' is an array with at least one element
        document.getElementById('responseText').innerText = data.data[0];  // Display the first fact
      } else {
        // Handle case where data is empty or not an array
        document.getElementById('responseText').innerText = "No facts available.";
      }
    })
    .catch(err => {
      console.error('Error:', err);
      document.getElementById('responseText').innerText = "Oops! Something went wrong.";
    });
}

