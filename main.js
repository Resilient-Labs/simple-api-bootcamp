document.querySelector('button').addEventListener('click', load)

function load(){
    let requestOptions = {
      method: 'get',
      redirect: 'follow'
    };
    
    fetch("https://api.allorigins.win/raw?url=http://makeup-api.herokuapp.com/api/v1/products.json")
      .then(response => response.json())
      .then(data => {
        console.log(data)

        const input = document.getElementById('product').value.toLowerCase()

        const product = data.find(item => 
          item.name.toLowerCase().includes(input) || 
          item.brand?.toLowerCase().includes(input) 

        )

        if (product){
          document.querySelector('h2').innerText = product.name
          document.querySelector('h3').innerText = product.brand
          document.querySelector('img').src = product.api_featured_image
          document.querySelector('span').innerText = product.price
          document.querySelector('p').innerText = product.description
        } else {
            document.querySelector('h2').innerText = "No product found"
            document.querySelector('h3').innerText = ""
            document.querySelector('span').innerText = ""
            document.querySelector('p').innerText = ""
        }
    })
    .catch(error => console.error("Error fetching data:", error));
}



// function load(){

//     const url = 'https://makeup-api.herokuapp.com/api/v1/products.json'
    
//     fetch(url)
//         .then(response => response.json())
//         .then(data => {
//             console.log(data)
//         })
        
// }