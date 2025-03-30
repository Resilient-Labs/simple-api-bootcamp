document.querySelector('button').addEventListener('click', getProductImage);

function getProductImage() {
    const inputProductType = document.querySelector('input').value; // Get the user input
    const url = `http://makeup-api.herokuapp.com/api/v1/products.json?product_type=${inputProductType}`; 

    const imgElement = document.getElementById('image');
    const brand = document.getElementById('brand')
    const description = document.getElementById('description')
    const link = document.getElementById('link')
    imgElement.src = '';  

    // Set the image source dynamically
    fetch(url) 
        .then(res => res.json()) //res is returing the of the json file results, 
        .then(data => {  //waiting for whats above to finish    
            console.log(data); // console.log data to make sure its working. want to see if posting in console 
            //console.log(data.file);

        
            imgElement.src = data[0].image_link;
            imgElement.alt = ""; 
            brand.innerHTML = data[0].brand;
            description.innerHTML = data[0].description;
            link.href = data[0].product_link;
        
        })
        .catch(err => {
            console.log(`Error: ${err}`);
        });
}