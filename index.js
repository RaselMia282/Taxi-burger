const loadCategory=()=>{
const uri = "https://taxi-kitchen-api.vercel.app/api/v1/categories"
fetch(uri)
.then(res=>res.json())
.then(data=>displayCategory(data.categories))
}

const displayCategory=(categories)=>{
  const catContainer = document.getElementById("category-container");
  catContainer.innerHTML="";
  for(let cat of categories){
    const categoryCard = document.createElement("div");
    categoryCard.innerHTML=`
    <button class="btn btn-block shadow btn-category" onclick="loadFoods(${cat.id})">
            <img
              src="${cat.categoryImg}"
              alt=""
              class="w-10"
            />${cat.categoryName}
          </button>`
          catContainer.append(categoryCard);
  }
}
// ..............2nd step for card section dynamically.
const loadFoods=(id)=>{
const url = `https://taxi-kitchen-api.vercel.app/api/v1/categories/${id}`
console.log(url);
}





loadCategory();