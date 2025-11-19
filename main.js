//Goal: Display data returned from an api

//The user enters the zip code and see where it's located
//Adding the event lister on the click
//Creating the function for the click button
//Putting input and url variables inside the function
//fetching url
//Showing data on the DOM using innerText
//Catching up errors 


document.querySelector('button').addEventListener('click', findArea)

//url=http://ZiptasticAPI.com/ZIPCODE

function findArea(){
    const zip = document.querySelector('input').value
    const url = `http://ZiptasticAPI.com/${zip}`
    //let location = document.querySelector("#location")

fetch(url)
     
    .then(res => res.json())
    .then(data => {
        console.log(data)
       
        //location.innerHTML = `zipcode is located in: ${data.city}, ${data.state}, ${data.country}`
        document.querySelector("#location").innerText = `Zipcode is located in: ${data.city}, ${data.state}, ${data.country}`
 
    })
     .catch(error => console.error(error)); 

} 





