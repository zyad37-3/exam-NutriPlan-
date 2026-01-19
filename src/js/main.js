/**
 * NutriPlan - Main Entry Point
 * 
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */
import *as A from"./ui/Prouduct.js"
A.productsApi()
A.categories()
A.searchProsuct()
A.areas()
// A.backtomeal()
import *as D from"./ui/SCANNER.js"
D.one()
D.categ()
D.searche()
D.logSerch()
let sidebar = document.querySelectorAll("#sidebar nav a")
let mainContent = document.querySelectorAll("#main-content section")
let sidebarpar = document.getElementById("sidebar")
let mealCategoriesSection = document.getElementById("meal-categories-section")
let allRecipesSection = document.getElementById("all-recipes-section")

let searchFiltersSection = document.getElementById("search-filters-section")
let header = document.getElementById("header")

let productsSection = document.getElementById("products-section")

let foodlogSection = document.getElementById("foodlog-section")

let headerMenuBtn = document.getElementById("header-menu-btn")
let body = document.querySelector("body")
let sidebarOverlay = document.getElementById("sidebar-overlay")
let sidebarCloseBtn = document.getElementById("sidebar-close-btn")


headerMenuBtn.addEventListener("click", function () {
    body.setAttribute("style", "overflow: hidden;")
    sidebarOverlay.classList.add("active")
    sidebarpar.classList.add("open")


})

sidebarCloseBtn.addEventListener("click", function () {

    body.removeAttribute("style", "overflow: hidden;")
    sidebarOverlay.classList.remove("active")
    sidebarpar.classList.remove("open")

})


sidebarOverlay.addEventListener("click",function(){
   
    body.removeAttribute("style", "overflow: hidden;")
    sidebarOverlay.classList.remove("active")
    sidebarpar.classList.remove("open")

})


for (let i = 0; i < sidebar.length; i++) {
     mainContent[3].setAttribute("style", "display: none;")
     mainContent[4].setAttribute("style", "display: none;")
     mainContent[5].setAttribute("style", "display: none;")
    sidebar[i].addEventListener("click", function () {
        
        
        for (let t = 0; t < mainContent.length; t++) {
            mainContent[t].setAttribute("style", "display: none;")
        
        


        sidebar[0].setAttribute("class", "nav-link flex items-center gap-3 px-3 py-2.5 text-gray-600 hover:bg-gray-50 rounded-lg transition-all");
        sidebar[1].setAttribute("class", "nav-link flex items-center gap-3 px-3 py-2.5 text-gray-600 hover:bg-gray-50 rounded-lg transition-all");
        sidebar[2].setAttribute("class", "nav-link flex items-center gap-3 px-3 py-2.5 text-gray-600 hover:bg-gray-50 rounded-lg transition-all");
       
        if (i === 0) {
            mealCategoriesSection.removeAttribute("style")
            allRecipesSection.removeAttribute("style")
            
            searchFiltersSection.removeAttribute("style")
            sidebar[0].setAttribute("class", "nav-link flex items-center gap-3 px-3 py-2.5 bg-emerald-50 text-emerald-700 rounded-lg transition-all");
            
        }
        if (i === 1) {
            productsSection.removeAttribute("style")
            sidebar[1].setAttribute("class", "nav-link flex items-center gap-3 px-3 py-2.5 bg-emerald-50 text-emerald-700 rounded-lg transition-all");
        }
        if (i === 2) {
            foodlogSection.removeAttribute("style")
            sidebar[2].setAttribute("class", "nav-link flex items-center gap-3 px-3 py-2.5 bg-emerald-50 text-emerald-700 rounded-lg transition-all");
        }

        }
    }
    )

}




/////////////////////////////////////////////////////////

