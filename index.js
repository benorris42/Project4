// look back at the <readme.md> file for some hints //
// working API key //
const giphyApiKey = "MhAodEJIJxQMxW9XqxKjyXfNYdLoOIym";
async function giphyRequest(query) {
    const response = await axios.get(`http://api.giphy.com/v1/gifs/search?api_key=${giphyApiKey}&q=${query}`);
    const data = response.data;
    return data;
}
document.addEventListener('DOMContentLoaded',function(){
    const search = document.getElementById('query');
    const submitButton = document.getElementById('generate');
    const clear = document.getElementById('clear');
    const container = document.getElementById('gif-container');
    function gifGenerate(result, img, attempt = 1) {
    const randomGif = result.data[Math.floor(Math.random() * result.data.length)];
    img.src = `${randomGif.images.original.url}`;
    img.onerror = function() {
        if (attempt <= 10) {
            attempt ++;
            gifGenerate(result, img, attempt);
        }
        else {
            console.error('Too many gif load attempts failed. Please try another search query or try again later.');
            img.remove();
        }
    }
    img.onload = function() {
        container.appendChild(img);
    }
}
    async function createNewGif(e) {
        e.preventDefault();
        if (search.value) {
            const input = search.value;
            const result = await giphyRequest(input);
            const newGif = document.createElement('img');
            newGif.className = 'gif';
            gifGenerate(result, newGif);
        }
        else {alert('Please input a search query!');}
    }
    function deleteGifs() {
        while (container.children[0]) {
            container.removeChild(container.children[0]);
        }
    }
    submitButton.addEventListener('click',e => createNewGif(e));
    clear.addEventListener('click', deleteGifs);
})