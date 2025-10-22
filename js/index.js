

// اخد قيمه العناصر
var productNameInput = document.getElementById("productName")
var productPriceInput = document.getElementById("productPrice")
var productCategoryInput = document.getElementById("productCategory")
var productDescriptionInput = document.getElementById("productDescription")
var addBtn = document.getElementById("addBtn")
var updateBtn = document.getElementById("updateBtn")

var productImageInput = document.getElementById("productImage")
var productSearchInput = document.getElementById("productSearch")

var products = []

//regex

var regex = {
    productName: {
        value: /^[A-Z][a-z]{2,}/,
        isValid: false
    },
    productPrice: {
        value: /^\d+(,\d{1,2})?$/,
        isValid: false
    },
    productCategory: {
        value: /^(mobile|tv|screen|laptop)$/i,
        isValid: false
    },
    productDescription: {
        value: /^[a-zA-Z0-9\s.,!?'"()&%@#*-]+$/,
        isValid: false
    }
}


if (localStorage.getItem("MyProduct") !== null) {
    products = JSON.parse(localStorage.getItem("MyProduct"))
    displayProduct(products)

}

// add function
function addProduct() {

    // console.log(productImageInput.files[0].name);


    var product = {
        id: products.length,
        name: productNameInput.value,
        price: productPriceInput.value,
        category: productCategoryInput.value,
        desc: productDescriptionInput.value,
        img: productImageInput.files[0]?.name // files[0] ثابته  // ? ==>  optional chain  > if dont put img

    }

    products.push(product)
    displayProduct(products)
    localStorage.setItem("MyProduct", JSON.stringify(products))
    clearForm()
    // console.log(products);

}

// عرض المنتج
function displayProduct(list) {
    console.log(list);
    
    var cartona = ''

    for (let i = 0; i < list.length; i++) {

        // remove new key when search is empty
        if (productSearchInput.value == "") {
            list[i]?.newName && delete list[i].newName
            // list[i].newName = null
        }

        // delete
        if (list[i] == null) {
            continue
        }
        

        cartona += ` <tr class="text-center border-2 border-gray">
                                <th scope="row">${i + 1}</th>
                                <td><img src="imgs/${list[i].img ? list[i].img : "Image-not-found.png"}" style= "width:50px; height:50px;" alt=""></td>
                                <td>${list[i].newName ? list[i].newName : list[i].name}</td>
                                <td>${list[i].price}</td>
                                <td>${list[i].category}</td>
                                <td>${list[i].desc}</td>
                                <td><div class="d-flex justify-content-center ">
                                    <button onclick="deleteProduct(${i})" class="btn btn-danger mx-1 d-flex justify-content-center align-items-center"><i class="fa-solid fa-trash"></i> Delete</button>
                                    <button onclick="fillUpdate(${i})" class="btn btn-success mx-1 d-flex justify-content-center align-items-center"><i class="fa-solid fa-pen-to-square"></i> Update</button>
                                </div></td>
                            </tr>`

    }
    document.getElementById("myRow").innerHTML = cartona
    clearForm()
}

function deleteProduct(id) {

    // products.splice(index,1)
    products[id] = null
    displayProduct(products)
    localStorage.setItem("MyProduct", JSON.stringify(products))
    // console.log(index); 


}

function fillUpdate(index) {

    temp = index
    //
    productNameInput.value = products[index]?.name
    productPriceInput.value = products[index]?.price
    productCategoryInput.value = products[index]?.category
    productDescriptionInput.value = products[index]?.desc

    addBtn.classList.add("d-none")
    updateBtn.classList.replace("d-none", "d-block")

}

function mainUpdate() {

    products[temp].name = productNameInput.value
    products[temp].price = productPriceInput.value
    products[temp].category = productCategoryInput.value
    products[temp].desc = productDescriptionInput.value

    products[temp].img = productImageInput.files[0]?.name


    displayProduct(products)
    localStorage.setItem("MyProduct", JSON.stringify(products))
    addBtn.classList.replace("d-none", "d-block")
    updateBtn.classList.add("d-none")
    clearForm()
}

// search

function searchProducts(term) {
    // console.log(term); 

    searchItems = []
    console.log(term);

    for (var i = 0; i < products.length; i++) {



        if (products[i]?.name.toLowerCase().includes(term.toLowerCase())) {

            console.log(products[i].name);




            // products[i].newName = products[i]?.name.replace(term.toLowerCase(), `<span class="bg-warning">${term.toLowerCase()}</span>`)

            products[i].newName = products[i].name.toLowerCase().replace(term.toLowerCase(),`<span class = "bg-warning">${term.toLowerCase()}</span>`)

            
            searchItems.push(products[i])
        }

    }
    displayProduct(searchItems)
}












function clearForm() {
    productNameInput.value = ''
    productPriceInput.value = ''
    productCategoryInput.value = ''
    productDescriptionInput.value = ''

    productImageInput.value = ''

    productNameInput.classList.remove("is-valid")
    productPriceInput.classList.remove("is-valid")
    productCategoryInput.classList.remove("is-valid")
    productDescriptionInput.classList.remove("is-valid")
}


// validation

function validProductInput(element) {
    elementInput = element
    if (regex[element.id].value.test(element.value)) {
        element.classList.add("is-valid")
        element.classList.remove("is-invalid")
        regex[element.id].isValid = true
        element.nextElementSibling.classList.replace("d-block", "d-none")
    }
    else {
        element.classList.add("is-invalid")
        element.classList.remove("is-valid")
        regex[element.id].isValid = false
        element.nextElementSibling.classList.replace("d-none", "d-block")
    }
    if (element.value == "") {
        element.classList.remove("is-valid")
        element.classList.remove("is-invalid")
    }
    toggleBtn()

}

function toggleBtn() {
    if (regex.productName.isValid && regex.productPrice.isValid && regex.productCategory.isValid && regex.productDescription.isValid) {
        addBtn.disabled = false

    } else {
        addBtn.disabled = true
    }
}
