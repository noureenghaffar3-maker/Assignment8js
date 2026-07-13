  let productsRow = document.getElementById('productsRow'); 
async function fetchData()  {
      
    let response = await fetch ('https://dummyjson.com/products', {

        method: "GET"});

    let result = await response.json();

    let data = result.products;

     productsRow.innerHTML = "" ;

     for (let i = 0; i < data.length; i++) {
        productsRow.innerHTML += `
        
        <div class="col-lg-3 col-md-4 col-sm-6 col-12 mb-4">

            <div class="card h-100 shadow-sm">

  <img src="${data[i].thumbnail}" class="card-img-top" alt="product Image">

  <div class="card-body">
    <h5 class="card-title">${data[i].title}</h5>

    <p class="card-text">${data[i].description.substring(0, 100)}...</p>
    
    <p><strong>Price:</strong>$${data[i].price}</p>

    <a href="#" class="btn btn-primary">Buy Now</a>
    </div>
            </div>
        </div>  `; 
     }
     
}

fetchData();