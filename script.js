const addBookmarkBtn = document.getElementById("add-bookmark");
const bookmarkList = document.getElementById("bookmark-list");
const bookmarkNameInput = document.getElementById("bookmark-name");
const bookmarkUrlInput = document.getElementById("bookmark-url");


document.addEventListener("DOMContentLoaded", function() {
  loadBookmarks();
  const searchInput = document.getElementById("bookmark-search");
  if (searchInput) {
    searchInput.addEventListener("input", filterBookmarks);
  }
});

addBookmarkBtn.addEventListener("click", function () {
  const name = bookmarkNameInput.value.trim();
  const url = bookmarkUrlInput.value.trim();

  if (!name || !url) {
    alert("Please enter both name and URL.");
    return;
  } else {
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      alert("Please enter a valid URL starting with http:// or https://");
      return;
    }

    addBookmark(name, url);
    saveBookmark(name, url);
    bookmarkNameInput.value = "";
    bookmarkUrlInput.value = "";
  }
});

function addBookmark(name, url, visitCount = 0, lastVisited = null) {
  const li = document.createElement("li");
  // Favicon
  const favicon = document.createElement("img");
  favicon.className = "bookmark-favicon";
  favicon.src = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(url)}&sz=64`;
  favicon.alt = "Favicon";

  // Info container
  const infoDiv = document.createElement("div");
  infoDiv.className = "bookmark-info";

  // Title
  const title = document.createElement("div");
  title.className = "bookmark-title";
  title.textContent = name;

  // URL
  const urlLink = document.createElement("a");
  urlLink.className = "bookmark-url";
  urlLink.href = url;
  urlLink.textContent = url;
  urlLink.target = "_blank";

  // Visit info
  const visitInfo = document.createElement("div");
  visitInfo.className = "bookmark-visit-info";
  visitInfo.style.fontSize = "0.92rem";
  visitInfo.style.color = "#b02a37";
  visitInfo.style.marginTop = "2px";
  visitInfo.textContent = `Visited: ${visitCount} time${visitCount === 1 ? '' : 's'}${lastVisited ? ` | Last: ${formatDate(lastVisited)}` : ''}`;

  infoDiv.appendChild(title);
  infoDiv.appendChild(urlLink);
  infoDiv.appendChild(visitInfo);

  // Actions
  const actionsDiv = document.createElement("div");
  actionsDiv.className = "bookmark-actions";

  // Visit button (opens link)
  const visitBtn = document.createElement("button");
  visitBtn.className = "bookmark-action-btn";
  visitBtn.title = "Visit";
  visitBtn.innerHTML = "<span aria-label='Visit'>&#128279;</span>"; // link icon
  visitBtn.onclick = () => {
    incrementVisit(name, url);
    window.open(url, '_blank');
  };

  // Edit button
  const editBtn = document.createElement("button");
  editBtn.className = "bookmark-action-btn";
  editBtn.title = "Edit";
  editBtn.innerHTML = "<span aria-label='Edit'>&#9998;</span>"; // pencil icon
  editBtn.onclick = function () {
    showEditForm(li, name, url);
  };

  // Remove button
  const removeBtn = document.createElement("button");
  removeBtn.className = "bookmark-action-btn";
  removeBtn.title = "Remove";
  removeBtn.innerHTML = "<span aria-label='Remove'>&#128465;</span>"; // trash icon
  removeBtn.onclick = function () {
    bookmarkList.removeChild(li);
    removeBookmarkFromStorage(name, url);
  };

  actionsDiv.appendChild(visitBtn);
  actionsDiv.appendChild(editBtn);
  actionsDiv.appendChild(removeBtn);

  li.appendChild(favicon);
  li.appendChild(infoDiv);
  li.appendChild(actionsDiv);

  bookmarkList.appendChild(li);
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  if (isNaN(d)) return '';
  return d.toLocaleDateString() + ' ' + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function incrementVisit(name, url) {
  let bookmarks = getBookmarksFromStorage();
  bookmarks = bookmarks.map(b => {
    if (b.name === name && b.url === url) {
      return {
        ...b,
        visitCount: (b.visitCount || 0) + 1,
        lastVisited: new Date().toISOString(),
      };
    }
    return b;
  });
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  loadBookmarks();
}

function showEditForm(li, oldName, oldUrl) {
  // Remove existing content
  li.innerHTML = "";

  // Favicon
  const favicon = document.createElement("img");
  favicon.className = "bookmark-favicon";
  favicon.src = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(oldUrl)}&sz=64`;
  favicon.alt = "Favicon";

  // Edit form
  const form = document.createElement("form");
  form.style.display = "flex";
  form.style.flexDirection = "column";
  form.style.gap = "8px";
  form.style.flex = "1 1 auto";
  form.onsubmit = function (e) {
    e.preventDefault();
    const newName = nameInput.value.trim();
    const newUrl = urlInput.value.trim();
    if (!newName || !newUrl) {
      alert("Please enter both name and URL.");
      return;
    }
    if (!newUrl.startsWith("http://") && !newUrl.startsWith("https://")) {
      alert("Please enter a valid URL starting with http:// or https://");
      return;
    }
    updateBookmarkInStorage(oldName, oldUrl, newName, newUrl);
    li.innerHTML = "";
    // Re-render the updated bookmark
    loadBookmarks();
    bookmarkList.removeChild(li);
  };

  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.value = oldName;
  nameInput.className = "bookmark-edit-input";
  nameInput.style.padding = "8px";
  nameInput.style.borderRadius = "6px";
  nameInput.style.border = "1.5px solid #7b1f24";
  nameInput.style.fontSize = "1rem";

  const urlInput = document.createElement("input");
  urlInput.type = "url";
  urlInput.value = oldUrl;
  urlInput.className = "bookmark-edit-input";
  urlInput.style.padding = "8px";
  urlInput.style.borderRadius = "6px";
  urlInput.style.border = "1.5px solid #7b1f24";
  urlInput.style.fontSize = "1rem";

  const saveBtn = document.createElement("button");
  saveBtn.type = "submit";
  saveBtn.textContent = "Save";
  saveBtn.style.background = "#7b1f24";
  saveBtn.style.color = "#fff8f3";
  saveBtn.style.border = "none";
  saveBtn.style.borderRadius = "6px";
  saveBtn.style.padding = "8px 16px";
  saveBtn.style.fontWeight = "600";
  saveBtn.style.cursor = "pointer";

  const cancelBtn = document.createElement("button");
  cancelBtn.type = "button";
  cancelBtn.textContent = "Cancel";
  cancelBtn.style.background = "#b02a37";
  cancelBtn.style.color = "#fff8f3";
  cancelBtn.style.border = "none";
  cancelBtn.style.borderRadius = "6px";
  cancelBtn.style.padding = "8px 16px";
  cancelBtn.style.fontWeight = "600";
  cancelBtn.style.cursor = "pointer";
  cancelBtn.onclick = function () {
    li.innerHTML = "";
    loadBookmarks();
    bookmarkList.removeChild(li);
  };

  const btnRow = document.createElement("div");
  btnRow.style.display = "flex";
  btnRow.style.gap = "8px";
  btnRow.appendChild(saveBtn);
  btnRow.appendChild(cancelBtn);

  form.appendChild(nameInput);
  form.appendChild(urlInput);
  form.appendChild(btnRow);

  li.appendChild(favicon);
  li.appendChild(form);
}

function updateBookmarkInStorage(oldName, oldUrl, newName, newUrl) {
  let bookmarks = getBookmarksFromStorage();
  let visitCount = 0, lastVisited = null;
  // Find old bookmark for visit info
  bookmarks.forEach(b => {
    if (b.name === oldName && b.url === oldUrl) {
      visitCount = b.visitCount || 0;
      lastVisited = b.lastVisited || null;
    }
  });
  // Remove old
  bookmarks = bookmarks.filter((bookmark) => bookmark.name !== oldName || bookmark.url !== oldUrl);
  // Add new
  bookmarks.push({ name: newName, url: newUrl, visitCount, lastVisited });
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
}

function getBookmarksFromStorage() {
  const bookmarks = localStorage.getItem("bookmarks");
  return bookmarks ? JSON.parse(bookmarks) : [];
}

function saveBookmark(name, url) {
  const bookmarks = getBookmarksFromStorage();
  bookmarks.push({ name, url, visitCount: 0, lastVisited: null });
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
}

function loadBookmarks() {
  bookmarkList.innerHTML = "";
  const bookmarks = getBookmarksFromStorage();
  bookmarks.forEach((bookmark) => addBookmark(bookmark.name, bookmark.url, bookmark.visitCount, bookmark.lastVisited));
}

function filterBookmarks() {
  const searchInput = document.getElementById("bookmark-search");
  const query = searchInput.value.trim().toLowerCase();
  bookmarkList.innerHTML = "";
  const bookmarks = getBookmarksFromStorage();
  bookmarks
    .filter(b => b.name.toLowerCase().includes(query) || b.url.toLowerCase().includes(query))
    .forEach(b => addBookmark(b.name, b.url, b.visitCount, b.lastVisited));
}

function removeBookmarkFromStorage(name, url) {
  let bookmarks = getBookmarksFromStorage();
  bookmarks = bookmarks.filter((bookmark) => bookmark.name !== name || bookmark.url !== url);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
}
