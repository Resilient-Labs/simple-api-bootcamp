    const API = 'fca_live_Ul39uSMr4S1ag9RSa9opF92F9GVtfRrlFLY4zWG3'
    const currencies = ['EUR','USD',"CAD"]
    let currencyData;
    
    fetch(`https://api.freecurrencyapi.com/v1/latest?apikey=${API}&currencies=${currencies.join(',')}`)
    .then(res => res.json())
    .then(data => {
        console.log(data)
        currencyData = data
    }) 
    .catch(err => {
        console.log(`error ${err}`)
    })
    

    const button = document.querySelector("button").addEventListener('click', displayCurrency)
    const input = document.querySelector('input')
    const h1 = document.querySelector('h1')
    

    function displayCurrency(){
        amount = input.value

        h1.innerText = `CAD: ${(currencyData.data.CAD * amount).toFixed(2)} , EUR: ${(currencyData.data.EUR * amount).toFixed(2)}`
    }