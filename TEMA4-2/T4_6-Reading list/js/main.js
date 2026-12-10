class Book {
    constructor(title, genre, author, read = false, readDate = null) {
        this.title = title;
        this.genre = genre;
        this.author = author;
        this.read = read;
        this.readDate = readDate; // Objeto Date() o null
    }
}

class BookList {
    constructor() {
        this.books = [];
        this.readCount = 0;
        this.unreadCount = 0;
        this.nextBook = null;
        this.currentBook = null;
        this.lastBook = null;
    }

    add(book) {
        this.books.push(book);
        this.actualizarReferencias();
    }

    finishCurrentBook() {
        if (!this.currentBook) return;

        this.currentBook.read = true;
        this.currentBook.readDate = new Date(Date.now());
        this.lastBook = this.currentBook;
        this.currentBook = this.nextBook;
        this.actualizarReferencias();
    }

    finishSpecificBook(index) {
        const book = this.books[index];
        if (!book || book.read) return;

        book.read = true;
        book.readDate = new Date(Date.now());
        this.lastBook = book;
        this.actualizarReferencias();
    }

    actualizarReferencias() {

        this.readCount = this.books.filter(b => b.read).length;
        this.unreadCount = this.books.filter(b => !b.read).length;


        const noLeidos = this.books.filter(b => !b.read);


        if (!this.currentBook || this.currentBook.read) {
            this.currentBook = noLeidos[0] || null;
        }

        this.nextBook = noLeidos.find(b => b !== this.currentBook) || null;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const myBookList = new BookList();

    const bookForm = document.getElementById("bookForm");
    const listaLibros = document.getElementById("listaLibros");
    const contadorLibros = document.getElementById("contadorLibros");

    // Formatear fecha como en la captura: "Friday, November 10, 2023"
    function formatearFecha(fecha) {
        const opciones = {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        };
        return fecha.toLocaleDateString("en-US", opciones);
    }


    function renderizarLista() {
        listaLibros.innerHTML = "";

        myBookList.books.forEach((book, index) => {
            const li = document.createElement("li");
            li.className = "item-libro";

            const textoEstado = book.read
                ? `Read on ${formatearFecha(book.readDate)}`
                : "Not Read";

            li.innerHTML = `
                <div class="info-libro">
                    <h3>${book.title}</h3>
                    <span>${book.author}</span>
                </div>
                <div class="estado-libro">${textoEstado}</div>
            `;

            li.addEventListener("click", () => {
                if (!book.read) {
                    if (book === myBookList.currentBook) {
                        myBookList.finishCurrentBook();
                    } else {
                        myBookList.finishSpecificBook(index);
                    }
                    renderizarLista();
                }
            });

            listaLibros.appendChild(li);
        });

        contadorLibros.textContent = `Books Read: ${myBookList.readCount} of ${myBookList.books.length}`;
    }


    bookForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const title = document.getElementById("title").value.trim();
        const author = document.getElementById("author").value.trim();
        const genre = document.getElementById("genre").value.trim();

        if (title && author && genre) {
            const nuevoLibro = new Book(title, genre, author);
            myBookList.add(nuevoLibro);
            renderizarLista();
            bookForm.reset();
        }
    });
});
