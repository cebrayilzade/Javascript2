const baseUrl = "https://dummyjson.com"

const loader = document.getElementById("loader");
const content =  document.getElementById("content");
const products =  document.getElementById("products");
const categories = document.getElementById("categories")
const totalCount = document.getElementById("totalCount")
const paginations = document.getElementById("paginations")




const getAllProducts = async()=>{
  try {
    const [res1, res2] = await Promise.allSettled([
      fetch(`${baseUrl}/products?limit=12&skip=0`),
      fetch(`${baseUrl}/products/categories`)

    ])
    const[data1,data2] = await Promise.allSettled([
      res1.value.json(),
      res2.value.json()
    ])
    renderData(data1.value.products);
    renderCategories(data2.value)

    totalCount.innerHTML = data1.value.total;
    generatePaginations(Math.ceil(data1.value.total /12))
    

    
  } catch (error) {
    alert("server error" , error.message)
    
  }
  finally{
    setTimeout(() => {
      document.getElementById("loader").classList.add("hidden");
      document.getElementById("content").classList.remove("hidden");
    }, 1000);

  }
}
getAllProducts()

const renderData  = (list)=>{
  products.innerHTML= ""
  list?.forEach(item => {
    products.innerHTML += `
     <div class="group relative overflow-hidden rounded-[28px] bg-zinc-900 border border-zinc-800 hover:border-pink-500 transition-all duration-500 shadow-2xl hover:-translate-y-2">

        <!-- IMAGE -->
        <div class="relative overflow-hidden bg-gradient-to-br from-pink-500/20 to-purple-500/20 p-6">
          
          <span class="absolute top-4 left-4 bg-pink-500 text-white text-xs px-3 py-1 rounded-full uppercase tracking-widest">
            ${item.category}
          </span>

          <img 
            src="${item.thumbnail}" 
            alt="${item.title}"
            class="w-full h-[260px] object-contain transition duration-500 group-hover:scale-110"
          />

          <div class="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition"></div>
        </div>

        <!-- CONTENT -->
        <div class="p-5 text-white">
          
          <div class="flex items-center justify-between mb-3">
            <h2 class="font-semibold text-lg line-clamp-1">
              ${item.title}
            </h2>

            <span class="text-yellow-400 text-sm">
              ⭐ ${item.rating}
            </span>
          </div>

          <div class="flex items-center justify-between">
            
            <div>
              <p class="text-zinc-400 text-sm">Price</p>
              <h3 class="text-2xl font-bold text-pink-400">
                $${item.price}
              </h3>
            </div>

            <button class="bg-white text-black px-4 py-2 rounded-xl font-medium hover:bg-pink-500 hover:text-white transition">
              Buy
            </button>

          </div>

        </div>

      </div>

    
    `
    
  });

}

const renderCategories = (list) =>{
  list.forEach(item=>{
    categories.innerHTML += `
        <button
        onclick="getCategoryProducts('${item.url}')"
      class="
        whitespace-nowrap
        px-6 py-3
        rounded-2xl
        bg-white
        border border-gray-200
        shadow-sm
        hover:bg-black
        hover:text-white
        hover:scale-105
        transition
        duration-300
        cursor-pointer
        font-semibold
      "
    >
      ${item.name}
    </button>
    
    `
  })
}

const getCategoryProducts = async(url)=>{
  loader.classList.remove("hidden")
  try {
    const data = await (await fetch(url)).json()  
    renderData(data.products)  
    totalCount.innerHTML = data.total;
    generatePaginations(Math.ceil(data.total /12))
    

  } catch (error) {
    alert("Server error" , error.message)
    
  }
  finally{
    loader.classList.add('hidden')

  }

}


const generatePaginations = (pagesCount) =>{
  paginations.innerHTML =""
  for (let i = 1; i <= pagesCount; i++) {
  paginations.innerHTML += `
    <button 
    onclick = "getPage(${i})"
     class="px-6 py-3 rounded-2xl bg-white border hover:bg-black  hover:text-white hover:scale-105 transition duration-300 cursor-pointer font-semibold">
      ${i}
    </button>
  `;
  }

}

const getPage = async (pageNum) =>{
  loader.classList.remove("hidden")
  try {
    let skip = (pageNum -1) * 12;
    const data = await (await   fetch(`${baseUrl}/products?limit=12&skip=${skip}`)).json()
    renderData(data.products)
    
  } catch (error) {
    alert("Server error", error.message)
    
  }
  finally{
      loader.classList.add("hidden")


  }
  

}