//Display statistics (top books and top visitors)
function displayStatistics() {
    displayTopBooks();
    displayTopVisitors();
}

function displayTopBooks() {
    const bookCounts = {};
    
    // Count how many times each book was borrowed
    cards.forEach(card => {
        bookCounts[card.bookId] = (bookCounts[card.bookId] || 0) + 1;
    });
    
    // Convert to array and sort by count
    const sortedBooks = Object.entries(bookCounts)
        .map(([bookId, count]) => {
            const book = findById(books, parseInt(bookId));
            return { book, count };
        })
        .filter(item => item.book) // Remove any books that don't exist
        .sort((a, b) => b.count - a.count)
        .slice(0, 5); // Top 5
    
    // Generate table HTML
    let html = '';
    sortedBooks.forEach((item, index) => {
        html += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.book.name}</td>
                <td>${item.book.author}</td>
                <td>${item.count}</td>
            </tr>
        `;
    });
    
    // If no data, show message
    if (html === '') {
        html = '<tr><td colspan="4">No data available</td></tr>';
    }
    
    $('#top-books-table tbody').html(html);
    console.log(`Displayed top ${sortedBooks.length} books`);
}

//Calculate and display top 5 most active visitors
function displayTopVisitors() {
    const visitorCounts = {};
    
    // Count how many books each visitor borrowed
    cards.forEach(card => {
        visitorCounts[card.visitorId] = (visitorCounts[card.visitorId] || 0) + 1;
    });
    
    // Convert to array and sort by count
    const sortedVisitors = Object.entries(visitorCounts)
        .map(([visitorId, count]) => {
            const visitor = findById(visitors, parseInt(visitorId));
            return { visitor, count };
        })
        .filter(item => item.visitor) // Remove any visitors that don't exist
        .sort((a, b) => b.count - a.count)
        .slice(0, 5); // Top 5
    
    // Generate table HTML
    let html = '';
    sortedVisitors.forEach((item, index) => {
        html += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.visitor.name}</td>
                <td>${item.visitor.phone}</td>
                <td>${item.count}</td>
            </tr>
        `;
    });
    
    // If no data, show message
    if (html === '') {
        html = '<tr><td colspan="4">No data available</td></tr>';
    }
    
    $('#top-visitors-table tbody').html(html);
    console.log(`Displayed top ${sortedVisitors.length} visitors`);
}

$(document).ready(function() {
    console.log('Statistics module loaded');
});

window.displayStatistics = displayStatistics;
window.displayTopBooks = displayTopBooks;
window.displayTopVisitors = displayTopVisitors;