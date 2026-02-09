let currentCardSort = 'id';

//card display func
function displayCards(cardsToDisplay = null) {
    // show which card
    let displayData = cardsToDisplay || cards;
    
    // sorting
    displayData = sortCards(displayData, currentCardSort);
    
    // table rows
    let html = '';
    displayData.forEach(card => {
        // find visi & book
        const visitor = findById(visitors, card.visitorId);
        const book = findById(books, card.bookId);
        
        // return date
        let returnDateCell;
        if (card.returnDate) {
            // been returned
            returnDateCell = card.returnDate;
        } else {
            // not yet return
            returnDateCell = `<button type="button" class="btn-icon return-book" data-id="${card.id}" title="Return book">↩</button>`;
        }
        
        html += `
            <tr>
                <td>${card.id}</td>
                <td>${visitor ? visitor.name : 'Unknown'}</td>
                <td>${book ? book.name : 'Unknown'}</td>
                <td>${card.borrowDate}</td>
                <td>${returnDateCell}</td>
            </tr>
        `;
    });
    
    // no cards message
    if (html === '') {
        html = '<tr><td colspan="5" style="text-align:center;">No cards found</td></tr>';
    }
    
    // insert html to body
    $('#cards-table tbody').html(html);
    console.log(`Displayed ${displayData.length} cards`);
}

// sort by field
function sortCards(cardsArray, sortBy) {
    const sorted = [...cardsArray];
    
    switch(sortBy) {
        case 'returnDate':
            // Sort by return date
            // Put unreturned books (null returnDate) at the end
            sorted.sort((a, b) => {
                if (!a.returnDate && !b.returnDate) return 0;
                if (!a.returnDate) return 1;  // a goes to end
                if (!b.returnDate) return -1; // b goes to end
                return a.returnDate.localeCompare(b.returnDate);
            });
            break;
        default: // 'id'
            sorted.sort((a, b) => a.id - b.id);
    }
    
    return sorted;
}

// modal func
function openCardModal() {
    // reset form
    $('#card-form')[0].reset();
    
    // Populate dropdowns
    populateVisitorDropdown();
    populateBookDropdown();
    
    // Show modal
    showModal('card-modal');
}

// close 
function closeCardModal() {
    hideModal('card-modal');
    $('#card-form')[0].reset();
}

// population visitor
function populateVisitorDropdown() {
    let html = '<option value="">Select visitor</option>';
    visitors.forEach(visitor => {
        html += `<option value="${visitor.id}">${visitor.name}</option>`;
    });
    $('#card-visitor').html(html);
}

// population book
function populateBookDropdown() {
    let html = '<option value="">Select book</option>';
    
    // show copied book
    books.forEach(book => {
        if (book.copies > 0) {
            html += `<option value="${book.id}">${book.name} (Available: ${book.copies})</option>`;
        }
    });
    
    $('#card-book').html(html);
}

//validation func
    function validateCardForm(formData) {
    // check selected visitor
    if (!formData.visitorId) {
        alert('Please select a visitor!');
        return false;
    }
    
    // check selected book
    if (!formData.bookId) {
        alert('Please select a book!');
        return false;
    }
    // cheek avail book
    const book = findById(books, formData.bookId);
    if (!book) {
        alert('Selected book not found!');
        return false;
    }
    
    if (book.copies <= 0) {
        alert('This book is not available (no copies left)!');
        return false;
    }
    
    return true;
}

// crud opera
function createCard() {
    // collect data
    const formData = {
        visitorId: parseInt($('#card-visitor').val()),
        bookId: parseInt($('#card-book').val()),
        borrowDate: getTodayDate()  // auto use today date
    };
    
    // valida
    if (!validateCardForm(formData)) {
        return;
    }
    
    // breate new card
    const newId = getNextId(cards);
    cards.push({
        id: newId,
        visitorId: formData.visitorId,
        bookId: formData.bookId,
        borrowDate: formData.borrowDate,
        returnDate: null  //not yet return
    });
    
    console.log(`Created new card ID ${newId}`);
    
    // decreas copied book
    const bookIndex = books.findIndex(b => b.id === formData.bookId);
    if (bookIndex !== -1) {
        books[bookIndex].copies--;
        console.log(`Decreased copies for book ID ${formData.bookId}, new count: ${books[bookIndex].copies}`);
    }
    
    // save to localstorage
    saveToStorage();
    
    // refresh
    displayCards();
    displayBooks();
    displayStatistics();
    
    showMessage('Book borrowed successfully!', 'success');
    closeCardModal();
}

// return a book
function returnBook(cardId) {
    // find card
    const card = cards.find(c => c.id === cardId);
    if (!card) {
        alert('Card not found!');
        return;
    }
    
    // check alr returned
    if (card.returnDate) {
        alert('This book has already been returned!');
        return;
    }
    
    // cf user
    const visitor = findById(visitors, card.visitorId);
    const book = findById(books, card.bookId);
    
    if (!confirm(`Return "${book.name}" borrowed by ${visitor.name}?`)) {
        return;
    }
    
    // set return date to today
    card.returnDate = getTodayDate();
    console.log(`Book returned, card ID ${cardId}, return date: ${card.returnDate}`);
    
    // increase copy book
    const bookIndex = books.findIndex(b => b.id === card.bookId);
    if (bookIndex !== -1) {
        books[bookIndex].copies++;
        console.log(`Increased copies for book ID ${card.bookId}, new count: ${books[bookIndex].copies}`);
    }
    
    // save
    saveToStorage();
    
    // refresh
    displayCards();
    displayBooks();
    displayStatistics();
    
    showMessage('Book returned successfully!', 'success');
}

// handler
$(document).ready(function() {
    console.log('Cards module loaded');
    
    // new card btn
    $('#new-card-btn').on('click', function() {
        console.log('New card button clicked');
        openCardModal();
    });
    
    // return book btn
    $(document).on('click', '.return-book', function() {
        const cardId = parseInt($(this).data('id'));
        console.log('Return book clicked, card ID:', cardId);
        returnBook(cardId);
    });
    
    // card form subm
    $('#card-form').on('submit', function(e) {
        e.preventDefault();
        console.log('Card form submitted');
        createCard();
    });
    
    // close 
    $('#card-modal-close').on('click', function() {
        console.log('Close card modal');
        closeCardModal();
    });
    
    // sort functionality
    $('#card-sort-select').on('change', function() {
        currentCardSort = $(this).val();
        console.log('Card sort changed to:', currentCardSort);
        displayCards();
    });
    
    $('#card-sort-btn').on('click', function() {
        currentCardSort = $('#card-sort-select').val();
        console.log('Card sort button clicked, sorting by:', currentCardSort);
        displayCards();
    });
});

window.displayCards = displayCards;
window.sortCards = sortCards;
window.openCardModal = openCardModal;
window.closeCardModal = closeCardModal;
window.populateVisitorDropdown = populateVisitorDropdown;
window.populateBookDropdown = populateBookDropdown;
window.createCard = createCard;
window.returnBook = returnBook;