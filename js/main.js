//Get a cat image from the cat api and place the photo in the DOM

fetch("https://api.thecatapi.com/v1/images/search?limit=10")
.then(res => res.json()) //parse response as JSON
.then(data => {
  console.log(data)
  document.querySelector('img').src = data[0].url
})

.catch (err => {
  console.log(`error ${err}`)
});


