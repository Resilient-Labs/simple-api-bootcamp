// create a variable to hold the current question from the API
let currentQ = null;

// create a variable to hold the category the user selects
let selectedCategory = "";

// saw questions show up as "&#039;s 1940&#039;s" and went to Google to see how to fix by decoding the html
function decode(html) {
    const t = document.createElement('textarea');
    t.innerHTML = html;
    return t.value;
}

// get all the category buttons from the HTML
document.querySelectorAll("#categories button").forEach(btn => {
    // when a button is clicked
    btn.addEventListener("click", () => {
        // remove "selected" from all buttons
        document.querySelectorAll("#categories button").forEach(b => b.classList.remove("selected"));
        // add "selected" to the category chosen
        btn.classList.add("selected");
        // save the data-cat value in to a variable
        selectedCategory = btn.dataset.cat;
    });
});

// create a function to call the trivia API
function getQuestion() {
    let url = "https://opentdb.com/api.php?amount=1&type=boolean&difficulty=medium";
    if (selectedCategory) url += `&category=${selectedCategory}`;

    // fetch data from API 
    fetch(url)
        .then(res => res.json())
        .then(data => {
            currentQ = data.results[0];
            document.querySelector("#question").textContent = decode(currentQ.question);

            // reset radio inputs
            document.querySelectorAll('input[name="choice"]').forEach(r => r.checked = false);
            document.querySelector("#feedback").textContent = "";
            document.querySelector("#submitAnswer").disabled = true;

            // hide the Next button until answer is submitted
            document.querySelector("#next").classList.add("hidden");
        })
        .catch(err => {
            console.error("Error:", err);
            document.querySelector("#question").textContent = "Error fetching question.";
        });
}

// enable submit once a choice is picked
function enableSubmitIfPicked() {
    const picked = document.querySelector('input[name="choice"]:checked');
    document.querySelector("#submitAnswer").disabled = !picked;
}

document.querySelector("#choices").addEventListener("change", enableSubmitIfPicked);

// handle Submit button click
document.querySelector("#submitAnswer").addEventListener("click", (e) => {
    e.preventDefault();
    const picked = document.querySelector('input[name="choice"]:checked');
    if (!picked || !currentQ) return;

    // check correctness
    if (picked.value === currentQ.correct_answer) {
        document.querySelector("#feedback").textContent = "Correct!";
    } else {
        document.querySelector("#feedback").textContent = `Incorrect! Correct answer: ${currentQ.correct_answer}`;
    }

    // disable submit button and show next
    document.querySelector("#submitAnswer").disabled = true;
    document.querySelector("#next").classList.remove("hidden");
});

// handle Next button click
document.querySelector("#next").addEventListener("click", getQuestion);

// handle Start Game click
document.querySelector("#startGame").addEventListener("click", getQuestion);
