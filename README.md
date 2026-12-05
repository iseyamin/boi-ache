# 📚 Boi-ache

**Boi-ache** is a book-discovery web app built with React. Browse a collection of books, view their details, save your favourites to a wishlist, and sort your list, all stored right in your browser. 🚀

## ✨ Features

- 🏠 **Home page** with an eye-catching banner and a responsive grid of book cards
- 🔍 **Book details page** showing review, author, category, tags, pages, publisher, year and rating
- ❤️ **Wishlist** powered by `localStorage`, so it persists after a refresh
- 🚫 **Duplicate protection**: the same book can't be added twice
- 🗑️ **Remove books** from the list with a SweetAlert confirmation
- ↕️ **Sort listed books** by number of pages or by rating
- 🗂️ **Tabs** for Read List and Wish List
- 🔔 **Toast notifications** when a book is added
- 📱 **Fully responsive** layout (mobile, tablet, desktop)
- 🧭 **Custom 404 page** and automatic **scroll-to-top** on route change

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| ⚛️ React | UI library |
| 🧭 React Router | Routing and data loaders |
| 🎨 Tailwind CSS | Styling |
| 🌼 daisyUI | UI components |
| 🗂️ React Tabs | Tab navigation |
| 🔔 React Toastify | Toast messages |
| 🍬 SweetAlert2 | Popup alerts |
| 😀 React Icons | Icons |
| ⚡ Vite | Build tool |

## 🗺️ Routes

| Path | Page |
|---|---|
| `/` | 🏠 Home (Banner + All Books) |
| `/about` | ℹ️ About |
| `/bookdetails/:id` | 📖 Book Details |
| `/rwList` | 📋 Listed Books (Read / Wish list) |
| `*` | ❌ Error page |

## 📁 Project Structure

```
src/
├── assets/                # Images
├── components/
│   ├── Banner/            # Hero banner
│   ├── Footer/            # Footer
│   └── Header/            # Navbar
├── pages/
│   ├── About/
│   ├── Book/              # Single book card
│   ├── BookDetails/
│   ├── Books/             # Books grid
│   ├── ErrorPage/
│   ├── Home/
│   ├── Root/              # Layout + ScrollToTop
│   ├── RWitem/            # Item in the listed books
│   └── RWlist/            # Listed books page
├── routes/
│   └── router.jsx         # createBrowserRouter config
├── utilities/
│   └── utility.js         # localStorage helpers
└── main.jsx
public/
└── booksData.json         # Book data
```

## 💾 How the Wishlist Works

Book IDs are stored in `localStorage` under the key `wish`:

- ➕ `addkor(id)`: add a book ID (skips duplicates)
- 📥 `dhor()`: get all saved IDs
- ➖ `bairkor(id)`: remove a book ID

The Listed Books page loads `booksData.json` and filters it using the saved IDs.

## 📦 Data Format

Each book in `public/booksData.json` looks like this:

```json
{
  "bookId": 1,
  "bookName": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "image": "https://example.com/cover.jpg",
  "review": "A classic story of ...",
  "totalPages": 180,
  "rating": 4.5,
  "category": "Classic",
  "tags": ["Fiction", "Classic"],
  "publisher": "Scribner",
  "yearOfPublishing": 1925
}
```

## 🚀 Getting Started

```bash
# 1️⃣ Clone the repository
git clone https://github.com/your-username/boi-ache.git

# 2️⃣ Go to the project folder
cd boi-ache

# 3️⃣ Install dependencies
npm install

# 4️⃣ Start the development server
npm run dev
```

Then open **http://localhost:5173** in your browser. 🌐

## 🔮 Future Improvements

- ✅ Build the **Read List** tab (currently "Coming")
- 🔎 Search and filter by category or tag
- 👤 User authentication
- 🌙 Dark mode toggle
- ☁️ Move wishlist storage to a backend database

## 🤝 Contributing

Contributions, issues and feature requests are welcome! Feel free to open an issue or submit a pull request. 💙

## 👨‍💻 Author

Made with ❤️ by **IS Eyamin**

⭐ If you like this project, give it a star!
