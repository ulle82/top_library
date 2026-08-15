const addNewButton = document.querySelector('.menu-button');
const cancelButton = document.querySelector('.cancelButton');
const overlay = document.querySelector('.overlay');
const form = document.querySelector('.newBook');
const mainApp = document.querySelector('.main-app');
const bookCount = document.querySelector('.book-count');
const unreadCount = document.querySelector('.unread-count');
const readCount = document.querySelector('.read-count');

const myLibrary = [];

function Book(title, author, pages, read) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
};

Book.prototype.toggleRead = function () {
    this.read = !this.read;
}

function addBookToLibrary(title, author, pages, read) {
    const newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
};

addNewButton.addEventListener("click", () => {
    overlay.classList.toggle("active");
});

cancelButton.addEventListener("click", () => {
    overlay.classList.remove("active");
    form.reset();
});

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);

    const title = formData.get("title");
    const author = formData.get("author");
    const pages = Number(formData.get("pages"));
    const read = formData.has("read");

    addBookToLibrary(title, author, pages, read);
    overlay.classList.remove("active");
    form.reset();
    render();
});

function render() {
    mainApp.textContent = "";
    let readBookCount = 0;

    myLibrary.forEach((book) => {
        // 1. Opret selve kort-div'en (div.book), og sæt dens data-id til book.id
        const card = document.createElement("div")
        card.classList.add('book');
        if (book.read) {
            card.classList.add('read');
        }
        card.dataset.id = book.id

        // 2. Opret h2.title med bogens titel
        const title = document.createElement("h2")
        title.classList.add('title');
        title.textContent = book.title;

        // 3. Opret div.author ("Author:") og div.authorName (bogens forfatter)
        const author = document.createElement("div");
        author.classList.add("author");
        author.textContent = "Author:";
        
        const authorName = document.createElement("div");
        authorName.classList.add("authorName");
        const emAuthor = document.createElement("em");
        emAuthor.textContent = book.author;

        // 4. Opret div.pages ("Pages:") og div.pagesNo (bogens sidetal)
        const pages = document.createElement("div");
        pages.classList.add("pages");
        pages.textContent = "Pages:";
        
        const pagesNo = document.createElement("div");
        pagesNo.classList.add("pagesNo");
        const emPages = document.createElement("em");
        emPages.textContent = book.pages;

        // 5. Opret div.buttons, samt de to knapper (readButton, removeButton) indeni den
        const buttons = document.createElement("div");
        buttons.classList.add("buttons");

        const readBtn = document.createElement("button");
        readBtn.classList.add("button", "readButton");
        readBtn.textContent = "Read";
        const remove = document.createElement("button");
        remove.classList.add("button", "removeButton");
        remove.textContent = "Remove";

        // 6. Sæt det hele sammen med appendChild, og tilføj kortet til mainApp
        mainApp.appendChild(card);
        card.appendChild(title);
        card.appendChild(author);
        card.appendChild(authorName);
        authorName.appendChild(emAuthor);
        card.appendChild(pages);
        card.appendChild(pagesNo);
        pagesNo.appendChild(emPages);
        card.appendChild(buttons);
        buttons.appendChild(readBtn);
        buttons.appendChild(remove);


        remove.addEventListener("click", () => {
            const index = myLibrary.findIndex(book2 => book2.id === book.id)
            myLibrary.splice(index,1);
            render();
        });

        readBtn.addEventListener("click", () => {
            book.toggleRead();
            render();
        });
        if(book.read) {
            readBookCount += 1;
        }
    });
    bookCount.textContent = myLibrary.length;
    readCount.textContent = readBookCount;
    unreadCount.textContent = myLibrary.length - readBookCount;



}



function addDummyBooks() {
    addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 310, true);
    addBookToLibrary("1984", "George Orwell", 328, true);
    addBookToLibrary("Dune", "Frank Herbert", 412, false);
    addBookToLibrary("The Da Vinci Code", "Dan Brown", 454, true);
    addBookToLibrary("Sapiens", "Yuval Noah Harari", 443, false);
    addBookToLibrary("The Hunger Games", "Suzanne Collins", 374, true);
}

addDummyBooks();
render();