//user clicks button
//button responds by asking for news data
//news data returns successfully
//news data shows on screen

const getNewsBtn = document.querySelector('#getNewsBtn');


getNewsBtn.addEventListener('click', getNews);

function getNews(){
    const articleImg = document.querySelector('#articleImg');
    const newsType = document.querySelector('#newsType');
    const newsLink = document.querySelector('#newsLink');
    const newsTitle = document.querySelector('#newsTitle');

    //fetch api to get news data
    let url = "https://ok.surf/api/v1/cors/news-feed";

    fetch(url)
        .then(res => {
            if(!res.ok){
                throw Error('Could not fetch data from that resource');
            }
            return res.json();
        })
        .then(data => {
            //Math.random() to randomize
            console.log(data)
            let newsCategories = Object.keys(data);
            console.log(newsCategories);
            let categoryNumber = Math.floor(Math.random() * newsCategories.length);
            console.log(categoryNumber);
            let randomCategory = newsCategories[categoryNumber];
            console.log(randomCategory);
            let categoryArticles = data[randomCategory]; //array of all articles
            console.log(categoryArticles);
            let randomArticle = categoryArticles[Math.floor(Math.random() * categoryArticles.length)];
            console.log(randomArticle);

            articleImg.src = randomArticle.og;
            newsLink.href = randomArticle.link;
            newsTitle.innerText = randomArticle.title;
            
        })
        .catch(err => {
            console.log(err);
        })
}
//object.keys, math.random to randomly choose a key, math.random to choose element in array, display all the elements inside that element
