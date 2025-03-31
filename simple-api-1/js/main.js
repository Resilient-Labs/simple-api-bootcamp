document.querySelector('button').addEventListener('click', getImage)    


function getImage(){

    const topic =  document.querySelector('input').value
    let image = document.querySelector('#randomImage')
   
    const apiKey = 'mWk1MuE4QbdYsbDjyJ43kU9RbRuRoMuMd9GI82udvkj4fuMKf5r3G4vU'
    const url = `https://api.pexels.com/v1/search?query=${topic}`

          fetch(url, {
            headers: {
                Authorization: apiKey // Include the API key in the Authorization header inside the fetch parameter
            }
        }) 
          .then(res => res.json()) 
          .then(data => { 
              console.log(data)
              console.log(topic)
            //   image.src = data.photos[0].src.medium; // Get the first photo from the results
              randomImage.src = data.photos[Math.floor(Math.random() * 15)].src.medium
            //   image.alt = `Image of ${query}`
                 
          })
          .catch(err =>{ 
              console.log(`error ${err}`)
          });  
  }



