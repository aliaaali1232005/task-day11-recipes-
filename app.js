let section = document.querySelector(".recipes");
function data(x) {
    section.innerHTML = ""
    let r = new XMLHttpRequest();

    r.open("GET", x, true)
    console.log(r)
    r.onload = () => {
        if (r.readyState == 4 && r.status == 200) {
            let data = JSON.parse(r.responseText);
            console.log(data)
            let recipes = data.recipes;
            recipes.forEach(element => {
                section.innerHTML += `
        <div class="card1">
        <img src="${element.image}">
        <div class="d1">
        <h3>${element.name}</h3>
        <p>${element.ingredients}</p>
        <a href="#">See Recipe> </a>
        </div>
        </div>
         `
            });
        }


    }



    r.send()

}

data("https://dummyjson.com/recipes")






let searchInput = document.querySelector("input");

searchInput.addEventListener("input", () => {
    let value = searchInput.value;

    let link = `https://dummyjson.com/recipes/search?q=${value}`
    data(link)
})
