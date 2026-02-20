
const URL = "https://jsonplaceholder.typicode.com/posts";

const Response = URL;

let factpara = document.querySelector('#fact')
let btn = document.querySelector("#btn");
let h3 = document.querySelector('#head3')

const fetchApi = async ()=>{
console.log('fetching data.......');
let apiRes = await fetch(Response)
console.log(apiRes)
let data = await apiRes.json()
console.log(data)
factpara.innerText = data[4].body;

}

btn.addEventListener('click', fetchApi)

let apiURL = "https://jsonplaceholder.typicode.com/todos";

let secondApi = async ()=>{
    console.log('fetching data 2 ')
    let advapi = await fetch(apiURL)
    console.log(advapi)

    let data2 = await advapi.json()
    console.log(data2)
    h3.innerText = data2[2].title
        
  
}

secondApi()