var productNameInput = document.getElementById("productName")
var productPriceInput = document.getElementById("productPrice")
var productCategoryInput = document.getElementById("productCategory")
var productDescriptionInput = document.getElementById("productDescription")


products = [] //global 
 
function addProduct() {
     var product = {
        name : productNameInput.value,
        price : productPriceInput.value,
        category :productCategoryInput.value,
        desc :productDescriptionInput.value
    }
    products.push(product)
}