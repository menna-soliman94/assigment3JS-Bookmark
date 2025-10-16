var siteName = document.getElementById("site-name")
var siteUrl = document.getElementById("site-url")
var siteList = []

if (localStorage.getItem("sitesArray") != null) {
    siteList = JSON.parse(localStorage.getItem("sitesArray"))
    displaySites(siteList)
}


function addSite() {

    if (checkValidation() == true) {
        var site = {
            nameUrl: siteName.value,
            url: siteUrl.value
        }

        siteList.push(site)
        localStorage.setItem("sitesArray", JSON.stringify(siteList))
        console.log(siteList)

        clearInputsValue()
        displaySites(siteList)
    }
}
function clearInputsValue() {
    siteName.value = ""
    siteUrl.value = ""
    siteName.classList.remove("is-valid")
    siteUrl.classList.remove("is-valid")
}

function deleteSite(index) {
    siteList.splice(index, 1)
    displaySites(siteList)
    localStorage.setItem("sitesArray", JSON.stringify(siteList))

}


function displaySites(array) {
    var cartona = ""
    for (var i = 0; i < array.length; i++) {
        cartona += `<tr>
                <th scope="row" class="p-3">${i + 1}</th>
                <td class="p-3">${array[i].nameUrl}</td>
                <td>
                  <a href="${array[i].url}" target="_blank">
                    <button class="btn-visit text-white border-1 rounded-2">
                      <i class="fa-solid fa-eye"></i>
                      <span>Visit</span>
                    </button>
                  </a>
                </td>
                <td>
                  <button onclick="deleteSite(${i})" class="btn-delete text-white border-1 rounded-2">
                    <i class="fa-solid fa-trash-can"></i>
                    <span>Delete</span>
                  </button>
                </td>
              </tr>`
    }
    document.getElementById("row-data").innerHTML = cartona

}


function validateName() {
    var regex = /^[a-zA-Z0-9]{3,}$/
    var errorMsg = document.getElementById("nameMsg")
    if (regex.test(siteName.value) == true) {
        siteName.classList.add("is-valid")
        siteName.classList.remove("is-invalid")
        errorMsg.classList.add("d-none")
        return true
    }
    else {
        siteName.classList.add("is-invalid")
        siteName.classList.remove("is-valid")
        errorMsg.classList.remove("d-none")
        return false

    }
}


function validateUrl() {
    var regex = /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()!@:%_\+.~#?&\/\/=]*)$/
    var errorMsg = document.getElementById("urlMsg")
    if (regex.test(siteUrl.value) == true) {
        siteUrl.classList.add("is-valid")
        siteUrl.classList.remove("is-invalid")
        errorMsg.classList.add("d-none")
        return true
    }
    else {
        siteUrl.classList.add("is-invalid")
        siteUrl.classList.remove("is-valid")
        errorMsg.classList.remove("d-none")
        return false

    }
}

function checkValidation() {
    if (validateName() == true && validateUrl() == true) {
        return true
    }
    else {
        return false
    }
}