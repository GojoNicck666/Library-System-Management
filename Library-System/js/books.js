let currentBookSort = 'id';
let currentBookSearch = '';
let editingBookId = null;

//display function
function displayBooks(booksToDisplay = null) {
    // show which book
    let displayData = booksToDisplay || books;
    
    // search
    if (currentBookSearch) {
        displayData = filterBooks(displayData, currentBookSearch);
    }
    
    // sorting
    displayData = sortBooks(displayData, currentBookSort);
    
    // table rows
    let html = '';
    displayData.forEach(book => {
        html += `
            <tr>
                <td>${book.id}</td>
                <td>${book.name}</td>
                <td>${book.author}</td>
                <td>${book.year}</td>
                <td>${book.publisher}</td>
                <td>${book.pages}</td>
                <td>${book.copies}</td>
                <td>
                    <button type="button" class="btn-icon edit-book" data-id="${book.id}" title="Edit book">✏️</button>
                </td>
                <td>
                    <button type="button" class="btn-icon delete-book" data-id="${book.id}" title="Delete book">🗑️</button>
                </td>
            </tr>
        `;
    });
    
    // message 'no book'
    if (html === '') {
        html = '<tr><td colspan="9" style="text-align:center;">No books found</td></tr>';
    }

    $('#books-table tbody').html(html);
    console.log(`Displayed ${displayData.length} books`);
}

// search items
function filterBooks(booksArray, searchTerm) {
    const term = searchTerm.toLowerCase();
    return booksArray.filter(book => 
        book.name.toLowerCase().includes(term) ||
        book.author.toLowerCase().includes(term) ||
        book.publisher.toLowerCase().includes(term)
    );
}

//sort book
function sortBooks(booksArray, sortBy) {
    const sorted = [...booksArray];
    
    switch(sortBy) {
        case 'name':
            sorted.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'author':
            sorted.sort((a, b) => a.author.localeCompare(b.author));
            break;
        case 'copies':
            sorted.sort((a, b) => a.copies - b.copies);
            break;
        default:
            sorted.sort((a, b) => a.id - b.id);
    }
    
    return sorted;
}

// modal function
function openBookModal(bookId = null) {
    editingBookId = bookId;
    
    if (bookId) {
        // edit
        const book = books.find(b => b.id === bookId);
        if (book) {
            $('#book-modal-title').text('Edit book:');
            $('#book-name').val(book.name);
            $('#book-author').val(book.author);
            $('#book-year').val(book.year);
            $('#book-publisher').val(book.publisher);
            $('#book-pages').val(book.pages);
            $('#book-copies').val(book.copies);
        }
    } else {
        // add
        $('#book-modal-title').text('New book:');
        $('#book-form')[0].reset();
    }
    
    showModal('book-modal');
}

//close
function closeBookModal() {
    hideModal('book-modal');
    editingBookId = null;
    $('#book-form')[0].reset();
}

// validation function
function validateBookForm(formData) {
    // check field
    if (!formData.name || !formData.author || !formData.year || 
        !formData.publisher || !formData.pages || !formData.copies) {
        alert('All fields are required!');
        return false;
    }
    
    // Check no negative numbers
    if (formData.year < 0) {
        alert('Year cannot be negative!');
        return false;
    }
    
    if (formData.pages < 0) {
        alert('Pages cannot be negative!');
        return false;
    }
    
    if (formData.copies < 0) {
        alert('Copies cannot be negative!');
        return false;
    }
    
    return true;
}

// crud opera
function saveBook() {
    // collect dara
    const formData = {
        name: $('#book-name').val().trim(),
        author: $('#book-author').val().trim(),
        year: parseInt($('#book-year').val()),
        publisher: $('#book-publisher').val().trim(),
        pages: parseInt($('#book-pages').val()),
        copies: parseInt($('#book-copies').val())
    };
    
    // valida
    if (!validateBookForm(formData)) {
        return;
    }
    
    // add & update
    if (editingBookId) {
        // update exist book
        const index = books.findIndex(b => b.id === editingBookId);
        if (index !== -1) {
            books[index] = { 
                id: editingBookId,
                ...formData
            };
            console.log(`Updated book ID ${editingBookId}`);
            showMessage('Book updated successfully!', 'success');
        }
    } else {
        // add new book
        const newId = getNextId(books);
        books.push({ 
            id: newId, 
            ...formData 
        });
        console.log(`Added new book with ID ${newId}`);
        showMessage('Book added successfully!', 'success');
    }
    
    saveToStorage();

    displayBooks();

    closeBookModal();
}

// delete book
function deleteBook(bookId) {
    const book = books.find(b => b.id === bookId);
    if (!book) return;
    
    if (!confirm(`Are you sure you want to delete "${book.name}"?`)) {
        return;
    }
    
    const index = books.findIndex(b => b.id === bookId);
    if (index !== -1) {
        books.splice(index, 1);
        console.log(`Deleted book ID ${bookId}`);
        showMessage('Book deleted successfully!', 'success');
        
        saveToStorage();
        displayBooks();
    }
}

// handlers
$(document).ready(function() {
    console.log('Books module loaded');
    
    // new book btn
    $('#new-book-btn').on('click', function() {
        console.log('New book button clicked');
        openBookModal(null);
    });
    
    // edit book btn
    $(document).on('click', '.edit-book', function() {
        const bookId = parseInt($(this).data('id'));
        console.log('Edit book clicked, ID:', bookId);
        openBookModal(bookId);
    });
    
    // Delete book btn
    $(document).on('click', '.delete-book', function() {
        const bookId = parseInt($(this).data('id'));
        console.log('Delete book clicked, ID:', bookId);
        deleteBook(bookId);
    });
    
    // Book form submission
    $('#book-form').on('submit', function(e) {
        e.preventDefault();
        console.log('Book form submitted');
        saveBook();
    });
    
    // Close modal btn
    $('#book-modal-close').on('click', function() {
        console.log('Close book modal');
        closeBookModal();
    });
    
    // Sort functionality
    $('#book-sort-select').on('change', function() {
        currentBookSort = $(this).val();
        console.log('Book sort changed to:', currentBookSort);
        displayBooks();
    });
    
    $('#book-sort-btn').on('click', function() {
        currentBookSort = $('#book-sort-select').val();
        console.log('Book sort button clicked, sorting by:', currentBookSort);
        displayBooks();
    });
    
    // Search functionality
    $('#book-search').on('input', function() {
        currentBookSearch = $(this).val().trim();
        console.log('Book search:', currentBookSearch);
        displayBooks();
    });
    
    $('#book-search-btn').on('click', function() {
        currentBookSearch = $('#book-search').val().trim();
        console.log('Book search button clicked');
        displayBooks();
    });
});

window.displayBooks = displayBooks;
window.filterBooks = filterBooks;
window.sortBooks = sortBooks;
window.openBookModal = openBookModal;
window.closeBookModal = closeBookModal;