var siteNameInput = document.getElementById("siteName");
var siteURLInput = document.getElementById("siteURL");
var addBtn = document.getElementById("addBtn");
var tableBody = document.getElementById("tableBody");
var nameStatus = document.getElementById("nameStatus");
var urlStatus = document.getElementById("urlStatus");

var bookmarks = [];

if (localStorage.getItem("bookmarksList") !== null) {
  bookmarks = JSON.parse(localStorage.getItem("bookmarksList"));
  displayBookmarks();
}

addBtn.onclick = function () {
  if (validateInputs()) {
    var bookmark = {
      name: siteNameInput.value.trim(),
      url: siteURLInput.value.trim(),
    };

    bookmarks.push(bookmark);
    localStorage.setItem("bookmarksList", JSON.stringify(bookmarks));
    displayBookmarks();
    clearInputs();
    resetIcons();
  } else {
    alert("⚠️ Please enter a valid site name and URL (e.g. https://example.com)");
  }
};


siteNameInput.addEventListener("input", function () {
  if (siteNameInput.value.trim() === "") {
    nameStatus.style.display = "none";
    siteNameInput.style.borderColor = "#ccc";
  } else if (siteNameInput.value.trim().length >= 3) {
    nameStatus.style.display = "inline";
    nameStatus.innerHTML = '<i class="fa-solid fa-check"></i>';
    nameStatus.className = "status-icon valid";
    siteNameInput.style.borderColor = "#198754";
  } else {
    nameStatus.style.display = "inline";
    nameStatus.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i>';
    nameStatus.className = "status-icon invalid";
    siteNameInput.style.borderColor = "#dc3545";
  }
});

siteURLInput.addEventListener("input", function () {
  var urlPattern = /^(https?:\/\/)?([\w\d-]+\.)+\w{2,}(\/.*)?$/;
  if (siteURLInput.value.trim() === "") {
    urlStatus.style.display = "none";
    siteURLInput.style.borderColor = "#ccc";
  } else if (urlPattern.test(siteURLInput.value.trim())) {
    urlStatus.style.display = "inline";
    urlStatus.innerHTML = '<i class="fa-solid fa-check"></i>';
    urlStatus.className = "status-icon valid";
    siteURLInput.style.borderColor = "#198754";
  } else {
    urlStatus.style.display = "inline";
    urlStatus.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i>';
    urlStatus.className = "status-icon invalid";
    siteURLInput.style.borderColor = "#dc3545";
  }
});

function displayBookmarks() {
  var html = "";
  for (var i = 0; i < bookmarks.length; i++) {
    html += `
      <tr>
        <td>${i + 1}</td>
        <td>${bookmarks[i].name}</td>
        <td>
          <a href="${bookmarks[i].url}" target="_blank">
            <button class="btn-visit"><i class="fa-solid fa-eye"></i> Visit</button>
          </a>
        </td>
        <td>
          <button class="btn-delete" onclick="deleteBookmark(${i})"><i class="fa-solid fa-trash-can"></i> Delete</button>
        </td>
      </tr>
    `;
  }
  tableBody.innerHTML = html;
}

function deleteBookmark(index) {
  bookmarks.splice(index, 1);
  localStorage.setItem("bookmarksList", JSON.stringify(bookmarks));
  displayBookmarks();
}

function clearInputs() {
  siteNameInput.value = "";
  siteURLInput.value = "";
}

function resetIcons() {
  nameStatus.style.display = "none";
  urlStatus.style.display = "none";
}

function validateInputs() {
  var nameValid = siteNameInput.value.trim().length >= 3;
  var urlValid = /^(https?:\/\/)?([\w\d-]+\.)+\w{2,}(\/.*)?$/.test(siteURLInput.value.trim());
  return nameValid && urlValid;
}
