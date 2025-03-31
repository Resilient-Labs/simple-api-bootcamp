document.querySelector('button').addEventListener('click', getKitty)

function kittyKeys(){
    const key = "live_z4zUQbzc0pk87zhPzuYtSmwrud8WjQMlf3kBOIKAhDruZp5bJJRmv1aYTyDpFmFa"
}
  
    function getKitty(){
        const catSelector = document.querySelector('button').value
    
    const url = 'https://api.thecatapi.com/v1/images/search?limit=10&breed_ids=beng&api_key=live_z4zUQbzc0pk87zhPzuYtSmwrud8WjQMlf3kBOIKAhDruZp5bJJRmv1aYTyDpFmFa'
        fetch(url,{headers: {
            'x-api-key': "live_z4zUQbzc0pk87zhPzuYtSmwrud8WjQMlf3kBOIKAhDruZp5bJJRmv1aYTyDpFmFa"
          }})
       .then((response) => {
         return response.json();
       })
      .then((data) => {
        let imagesData = data;
        imagesData.map(function(imageData) {
          
          let image = document.createElement('img');
          //use the url from the image object
          image.src = `${imageData.url}`;
              
          let gridCell = document.createElement('div');
          gridCell.classList.add('col');
          gridCell.classList.add('col-lg');
          gridCell.appendChild(image)
            
          document.getElementById('grid').appendChild(gridCell);
          
          });
      })
      .catch(function(error) {
         console.log(error);
      })};