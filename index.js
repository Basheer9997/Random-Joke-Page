let jokeTextEl = document.getElementById("jokeText");
let spinnerEl = document.getElementById("spinner");
let jokeBtnEl = document.getElementById("jokeBtn");

let options = {
    method: "GET"
};

function getHTTPRequest() {
    spinnerEl.classList.remove("d-none");
    jokeTextEl.classList.add("d-none");
    let url = "https://apis.ccbp.in/jokes/random";

    fetch(url, options)
        .then(function(response) {
            return response.json();
        })
        .then(function(jsonData) {
            console.log(jsonData);
            let {
                value
            } = jsonData;
            spinnerEl.classList.add("d-none");
            jokeTextEl.classList.remove("d-none");
            console.log(value);

            jokeTextEl.textContent = value;

        })
}

jokeBtnEl.addEventListener("click", getHTTPRequest);