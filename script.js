document.querySelector('.button').addEventListener('click', getQuote)

//The API produced a CORS error, a proxy was used to bypass it
let link = 'https://buddha-api.com/api/random'
let proxy = 'https://api.allorigins.win/get?url=' + encodeURIComponent(link)

function getQuote() {
    let quote = document.querySelector('.quoteInsert').value
    fetch(proxy)
        .then(res => res.json())
        .then(data => {
            const parsed = JSON.parse(data.contents)
            console.log(parsed)
            document.querySelector('.quoteInsert').innerText = parsed.text
        })
        .catch(err => {
            console.log(`error ${err}`)
        });
}