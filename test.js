class Book {
    constructor(title, author, year) {
        this.title = title;
        this.author = author;
        this.year = year;
        this.available = true; // Defaults to true
    }
}

class Library {
    constructor() {
        this.books = [];
    }

   
    addBook(book) {
        this.books.push(book);
        console.log(`"${book.title}" has been added to the library.`);
    }

    // Method to borrow a book
    borrowBook(title) {
        const book = this.books.find(b => b.title === title);
        
        if (!book) {
            console.log(`Sorry, the book "${title}" was not found.`);
            return false;
        }
        
        if (!book.available) {
            console.log(`Sorry, "${title}" is currently unavailable (already borrowed).`);
            return false;
        }
        
        // Mark as unavailable
        book.available = false;
        console.log(`You have successfully borrowed "${title}".`);
        return true;
    }

    // Method to return a book
    returnBook(title) {
        const book = this.books.find(b => b.title === title);
        
        if (!book) {
            console.log(`Error: The book "${title}" does not belong to this library.`);
            return false;
        }
        
        if (book.available) {
            console.log(`"${title}" was already in the library.`);
            return true;
        }
        
        // Mark as available
        book.available = true;
        console.log(`Thank you for returning "${title}".`);
        return true;
    }

    // Method to list all available books
    listAvailableBooks() {
        console.log("\n--- Currently Available Books ---");
        const availableBooks = this.books.filter(book => book.available);
        
        if (availableBooks.length === 0) {
            console.log("No books are available right now.");
        } else {
            availableBooks.forEach(book => {
                console.log(`- ${book.title} by ${book.author} (${book.year})`);
            });
        }
        console.log("----------------------------------\n");
    }
}
