/*
'https://randomuser.me/api/ tested with Postman. Works!

API should send back a response with the persons name, country/state/ and image (and more)
*/

let btn = document.querySelector('button')

btn.addEventListener("click", getPersonData)

function getPersonData(){
    let API_URL = 'https://randomuser.me/api/'
    let usersName = document.querySelector('h1')
    let imgOfUser = document.querySelector('img')
    let countryOfUser = document.querySelector('h2')
    let nationalityOfUser = document.querySelector('p')

    fetch(API_URL)
    .then(res => res.json())
    .then(data => {
        console.log(data["results"][0])
        // get the results array in the API
        let dataResultsArray = data.results[0]
        // put the card data inside the card in the ui
        usersName.innerHTML =` ${dataResultsArray.name.title}. ${dataResultsArray.name.first} ${dataResultsArray.name.last}`
        imgOfUser.src = dataResultsArray.picture.large
        countryOfUser.innerHTML = `${dataResultsArray.location.country}`
        nationalityOfUser.innerHTML = `nationality: ${dataResultsArray.nat}`

    })

}
