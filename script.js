const btn = document.getElementById("btn");
const card = document.getElementById("card");
const container = document.querySelector(".container");
const input = document.getElementById("country");
btn.addEventListener("click", async (event) => {
  event.preventDefault();
  const cname = input.value;
  if (cname) {
    try {
      const response = await fetch(
        `https://restcountries.com/v3.1/name/${cname}`
      );
      if(!response.ok){
        displayError("invalid country name");
      } else{
         console.log(response);  
      const data = await response.json();
      console.log(data)
      displayCountry(data);
      }
     
      
    } catch (error) {
      displayError(error);
    }
  } else {
    displayError("please enter a country");
  }
});
function displayError(error) {
  const ErrorText = document.createElement("p");
  ErrorText.innerHTML = error;
  ErrorText.classList.add("alert", "alert-danger");
  card.appendChild(ErrorText);
}
function displayCountry(data) {
  card.textContent = "";
  const name=data[0].name.common;
  const capital = data[0].capital[0];
  const population = data[0].population;
    const currencyKey = data[0].currencies ? Object.keys(data[0].currencies)[0] : null;
  const currency = currencyKey ? data[0].currencies[currencyKey].name : "N/A";
  const flag = data[0].flags.png;
  const languages = data[0].languages;
  const borders = data[0].borders;



  

  const nameEl = document.createElement("h1");
  const capitalEl = document.createElement("p");
  const populationEl = document.createElement("p");
  const currencyEl = document.createElement("p");
  const flagEl = document.createElement("p");
  const langEl = document.createElement("p");
  const bordersEl = document.createElement("p");

nameEl.innerHTML=name;
  capitalEl.innerHTML = "capital:" + capital;
  populationEl.innerHTML =
    "population:" + Number(population).toLocaleString("en-US");
  currencyEl.innerHTML = "currency:" + currency;
  flagEl.innerHTML = `flag:<img src=${flag} class="img-fluid" style="width:30px;height:20px">`;
  langEl.innerHTML = "languages:" + JSON.stringify(languages);
  bordersEl.innerHTML = "borders:" + borders[0] + "," + borders[1]+","+borders[2];
l.src=map
  nameEl.classList.add("bg-warning","p-2","fw-bolder", "border-bottom");
  capitalEl.classList.add( "border-bottom");
  populationEl.classList.add( "border-bottom");
  currencyEl.classList.add(  "border-bottom");
  bordersEl.classList.add( "border-bottom");
  flagEl.classList.add( "border-bottom");
  langEl.classList.add("border-bottom");

  card.appendChild(nameEl);
  card.appendChild(flagEl);
  card.appendChild(capitalEl);
  card.appendChild(langEl);
  card.appendChild(populationEl);
  card.appendChild(currencyEl);
  card.appendChild(bordersEl);
}
