
# Bookmark Saver — Project Guide (Small Build #9)

A simple, elegant web app to save, manage, and quickly access your favorite bookmarks. Built with vanilla JavaScript, HTML, and CSS, it features a modern UI, search, edit, and visit tracking — all stored locally in your browser.

## 🚀 Features

- **Add Bookmarks:** Save any website with a name and URL.
- **Favicon Display:** Each bookmark shows the site's favicon for quick recognition.
- **Edit & Remove:** Update or delete bookmarks inline.
- **Visit Tracking:** See how many times and when you last visited each bookmark.
- **Search/Filter:** Instantly filter bookmarks by name or URL.
- **Clear All:** Remove all bookmarks with one click (with confirmation).
- **Responsive UI:** Clean, mobile-friendly design with royal red & cream theme.
- **Local Storage:** All data is saved in your browser — no backend required.

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3
- **Logic:** Vanilla JavaScript (ES6+)
- **Storage:** Browser localStorage

## 📂 File Structure

- `index.html` — Main app structure and UI
- `style.css` — Royal red & cream theme, card layout, responsive styles
- `script.js` — Bookmark logic, localStorage, search, edit, visit tracking

## ⚙️ How It Works

- Bookmarks are stored as objects in localStorage:

```js
{
	name: "Example Site",
	url: "https://example.com",
	visitCount: 3,
	lastVisited: "2025-11-30T13:00:00.000Z"
}
```
- Adding, editing, or removing bookmarks updates localStorage and the UI.
- Clicking the link or visit icon increases the visit count and updates the last visited time.
- The search bar filters bookmarks in real time.

## 📝 Usage

1. **Add a Bookmark:** Enter a name and a valid URL (starting with http:// or https://), then click "Add Bookmark".
2. **Edit:** Click the pencil icon to update a bookmark's name or URL.
3. **Remove:** Click the trash icon to delete a bookmark.
4. **Visit:** Click the link icon or the URL to open the site in a new tab (visit count updates).
5. **Search:** Use the search bar to filter bookmarks by name or URL.
6. **Clear All:** (If enabled) Click the clear all button to remove all bookmarks after confirmation.

## 🎨 UI/UX Features

- **Card Layout:** Bookmarks are shown as cards with favicon, title, URL, and action icons.
- **Royal Red & Cream Theme:** Elegant, modern color palette.
- **Responsive Design:** Looks great on desktop and mobile.
- **Action Icons:** Intuitive icons for visit, edit, and delete.
- **Truncated Text:** Long names/URLs are truncated for a clean look.

## 💻 Run Locally

1. Download or clone the repository:
	 ```bash
	 git clone https://github.com/Niteshagarwal01/basic-projects.git
	 cd basic-projects/05-bookmark-saver
	 ```
2. Open `index.html` in your browser.
3. No installation or API keys required.

## 🔧 Customization

- **Theme Colors:** Change the main colors in `style.css` for a different look.
- **Bookmark Limit:** (Optional) Add a limit to the number of bookmarks in `script.js`.
- **Default Bookmarks:** Pre-populate bookmarks by editing the initial localStorage setup.

## 📱 Responsive Design

- Cards and controls adapt to mobile screens.
- Action buttons remain accessible and easy to tap.

## 🚀 Future Enhancements

- **Folders/Tags:** Organize bookmarks by category.
- **Import/Export:** Download/upload bookmarks as JSON or CSV.
- **Drag & Drop:** Reorder bookmarks by dragging.
- **Dark Mode:** Toggle between light and dark themes.

---

*Contributions welcome — feel free to open issues or PRs to add features or improve the UI!*
