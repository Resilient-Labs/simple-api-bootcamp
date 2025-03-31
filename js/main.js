let hearts = 3
let counter = 10
let random = 0 

function fetchDogPic() {
    const url = `https://dog.ceo/api/breeds/image/random`
    fetch(url)
        .then( res => res.json())
        .then( data => {
            document.querySelector('.dogImage').src = data.message
        })
        .catch(err => console.log(err))
}

const decreaseCounter = () => counter -= 1
const getNewRandom = () => random = Math.floor(Math.random() * 10)
const decreaseHearts = () => {
    hearts -= 1
    document.querySelector('.counter').textContent = hearts
}


function onGuilty() {
    decreaseCounter()
    if (random === (10 - counter)) {
        alert("You win!!")
        gameStart()
    } else {
        decreaseHearts()
        alert("Awwww, the dog was inocent!!")

        if (hearts <= 0) {
            alert("Now we will never know... Try again!")
            gameStart()
        } else {
            fetchDogPic()
        }
    }
}

function onNotGuilty () {
    decreaseCounter()
    if (random === (10 - counter)) {
        alert("You missed it!! He was the one!! Try again!")
        gameStart()
    } else {
        if (hearts <= 0) {
            alert("Now we will never know... Try again!")
            gameStart()
        } else {
            fetchDogPic()
        }
    }
}

function gameStart() {
    hearts = 3
    counter = 10
    document.querySelector('.counter').textContent = hearts
    getNewRandom()
    fetchDogPic()
}

document.querySelector('.guiltyBtn').addEventListener('click', onGuilty)
document.querySelector('.notGuiltyBtn').addEventListener('click', onNotGuilty)
gameStart()

