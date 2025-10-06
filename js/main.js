//activate button with eve listen
document.querySelector('button').addEventListener('click', generateCompliment)

function generateCompliment() {
    //prep div to accept inputs, add loading screen
    const complimentDiv = document.getElementById('compliment');
    complimentDiv.innerText = "This Compliment Is Only For You...";
    
    // API key was blocked by github
    const keysToSuccess = 'Place API Here'
    // reference: openai api documentation 
    fetch("https://api.openai.com/v1/completions", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${keysToSuccess}` //API key was blacked by github. ensure you entered api key
        },
        body: JSON.stringify({
            model: "gpt-4",
            prompt: "Give me a unique, funny, and heartwarming compliment.",
            max_tokens: 60,
            temperature: 0.8,
        })
    })
        //Get response, parse, add to dom
        .then(response => response.json())
        .then(data => {
            const compliment = data.choices &&
                data.choices[0].text.trim();
            complimentDiv.innerText = compliment || "Oops, no compliment today!";
        })
        .catch(err => {
            console.log(`error ${err}`)
            complimentDiv.innerText = "Something went wrong. Try again!";
        });
}
