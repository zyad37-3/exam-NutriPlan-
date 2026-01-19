
let productCategories=document.querySelectorAll("#product-categories button")
let barcodeInput=document.getElementById("barcode-input")
let productSearchInput=document.getElementById("product-search-input")

export function searche(dataPrd){
barcodeInput.addEventListener("change",function(){
  console.log(barcodeInput.value);
  
  let find=dataPrd.find((item)=>item.barcode===barcodeInput.value)
  console.log(find);
  if (find){
    ProductScanner([find])
  }
  
})




} 



export function logSerch(dataPrd){
productSearchInput.addEventListener("change",function(){


 
  console.log(productSearchInput.value);
  console.log(dataPrd[0].name);
  
  let findnum=dataPrd.filter((item)=> item.name.toLowerCase().trim()===productSearchInput.value.toLowerCase().trim())

  console.log(findnum);




  if (findnum){
    ProductScanner(findnum)
  }
  console.log("yell");
  
})




} 




export async function one(catag){
    
  let res = await fetch(`https://nutriplan-api.vercel.app/api/products/category/${catag}`)

  let data = await res.json()
 console.log(data.results);
 let dataPrd=data.results
  ProductScanner(dataPrd)
  console.log(productCategories);
  searche(dataPrd)
}


export async function categ(){
    for (let i = 0; i < productCategories.length; i++) {
   productCategories[i].addEventListener("click",function(){
    let catag=this.textContent.trim()
    one(catag)
   })
      
    }
 

}

export function ProductScanner(dataPrd){
 let cartona="";
  for(let i=0;i<dataPrd.length; i++){
    cartona+=`              <div
                class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                data-barcode="7613034626844"
              >
                <div
                  class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                >
                  <img
                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    src=${dataPrd[i].image}
                    alt="Product Name"
                    loading="lazy"
                  />

                  <!-- Nutri-Score Badge -->
                  <div
                    class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
                  >
                    Nutri-Score ${dataPrd[i].nutritionGrade}
                  </div>

                  <!-- NOVA Badge -->

                  <div
                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    title="NOVA 2"
                  >
                    ${dataPrd[i].novaGroup}
                  </div>
                </div>

                <div class="p-4">
                  <p
                    class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                  >
                    ${dataPrd[i].brand}
                  </p>
                  <h3
                    class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                  >
                    ${dataPrd[i].name}
                  </h3>

                  <div
                    class="flex items-center gap-3 text-xs text-gray-500 mb-3"
                  >
                    <span
                      ><i class="fa-solid fa-weight-scale mr-1"></i>${dataPrd[i].nutrients.fiber}g</span
                    >
                    <span
                      ><i class="fa-solid fa-fire mr-1"></i>${dataPrd[i].nutrients.calories} kcal/100g</span
                    >
                  </div>

                  <!-- Mini Nutrition -->
                  <div class="grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                      <p class="text-xs font-bold text-emerald-700">${dataPrd[i].nutrients.protein}g</p>
                      <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                      <p class="text-xs font-bold text-blue-700">${dataPrd[i].nutrients.carbs}g</p>
                      <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                      <p class="text-xs font-bold text-purple-700">${dataPrd[i].nutrients.fat}g</p>
                      <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                      <p class="text-xs font-bold text-orange-700">${dataPrd[i].nutrients.sugar}g</p>
                      <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                  </div>
                </div>
              </div>
`
document.getElementById("products-grid").innerHTML=cartona
  }
}




    
    
    
    
    
   