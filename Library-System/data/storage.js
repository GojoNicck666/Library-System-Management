let books = [];
let visitors = [];
let cards = [];

// insert data
const sampleBooks = [
    { id: 1, name: 'JS Part 1', author: 'John Smith', year: 2018, publisher: 'Tech Press', pages: 320, copies: 3 },
    { id: 2, name: 'JS Part 2', author: 'John Smith', year: 2019, publisher: 'Tech Press', pages: 340, copies: 0 },
    { id: 3, name: 'HTML+CSS book', author: 'Jane Doe', year: 2017, publisher: 'Web Publishing', pages: 450, copies: 1 },
    { id: 4, name: 'Bootstrap', author: 'Mike Johnson', year: 2020, publisher: 'Design Co', pages: 280, copies: 2 },
    { id: 5, name: 'SQL Part 1', author: 'Sarah Williams', year: 2019, publisher: 'Data Press', pages: 390, copies: 2 },
    { id: 6, name: 'SQL Part 2', author: 'Sarah Williams', year: 2020, publisher: 'Data Press', pages: 410, copies: 3 },
    { id: 7, name: 'SQL Part 3', author: 'Sarah Williams', year: 2021, publisher: 'Data Press', pages: 430, copies: 2 },
    { id: 8, name: 'PHP for beginner', author: 'Robert Brown', year: 2018, publisher: 'Code Masters', pages: 350, copies: 0 },
    { id: 9, name: 'C# for beginner', author: 'Alice Green', year: 2019, publisher: 'MS Publishing', pages: 380, copies: 0 },
    { id: 10, name: 'C++ for beginner', author: 'David White', year: 2017, publisher: 'Code Academy', pages: 420, copies: 0 }
];

const sampleVisitors = [
    { id: 1, name: 'Colette Kelley', phone: '012 435 45 67' },
    { id: 2, name: 'Ruby-Rose Lennon', phone: '012 647 34 24' },
    { id: 3, name: 'Leanne Gibbons', phone: '012 879 78 45' },
    { id: 4, name: 'Rumaisa Peel', phone: '012 456 64 67' },
    { id: 5, name: 'Gene Medrano', phone: '012 245 47 89' },
    { id: 6, name: 'Sheridan Tucker', phone: '012 345 85 90' },
    { id: 7, name: 'Christina Mack', phone: '012 123 36 46' },
    { id: 8, name: 'Everly Moses', phone: '012 567 89 12' },
    { id: 9, name: 'Kara Feeney', phone: '012 234 56 78' },
    { id: 10, name: 'Cameron Rennie', phone: '012 890 12 34' }
];

const sampleCards = [
    { id: 1, visitorId: 1, bookId: 1, borrowDate: '2019-01-12', returnDate: '2019-03-12' },
    { id: 2, visitorId: 2, bookId: 2, borrowDate: '2019-01-12', returnDate: null },
    { id: 3, visitorId: 3, bookId: 3, borrowDate: '2019-01-12', returnDate: null },
    { id: 4, visitorId: 4, bookId: 4, borrowDate: '2019-01-12', returnDate: '2019-03-12' },
    { id: 5, visitorId: 5, bookId: 5, borrowDate: '2019-01-12', returnDate: '2019-03-12' },
    { id: 6, visitorId: 6, bookId: 6, borrowDate: '2019-01-12', returnDate: '2019-03-12' },
    { id: 7, visitorId: 7, bookId: 7, borrowDate: '2019-01-12', returnDate: '2019-03-12' },
    { id: 8, visitorId: 8, bookId: 8, borrowDate: '2019-01-12', returnDate: null },
    { id: 9, visitorId: 9, bookId: 9, borrowDate: '2019-01-12', returnDate: null },
    { id: 10, visitorId: 10, bookId: 10, borrowDate: '2019-01-12', returnDate: null }
];

/* save all data to localStorage */
function saveToStorage() {
    try {
        localStorage.setItem('library_books', JSON.stringify(books));
        localStorage.setItem('library_visitors', JSON.stringify(visitors));
        localStorage.setItem('library_cards', JSON.stringify(cards));
        console.log('Data saved to localStorage successfully');
    } catch (error) {
        console.error('Error saving to localStorage:', error);
    }
}

/* load  all data */
function loadFromStorage() {
    try {
        // load   books
        const storedBooks = localStorage.getItem('library_books');
        if (storedBooks) {
            books = JSON.parse(storedBooks);
            console.log('Books loaded from localStorage:', books.length);
        } else {
            books = [...sampleBooks];
            console.log('Initialized with sample books:', books.length);
        }

        // load visitors
        const storedVisitors = localStorage.getItem('library_visitors');
        if (storedVisitors) {
            visitors = JSON.parse(storedVisitors);
            console.log('Visitors loaded from localStorage:', visitors.length);
        } else {
            visitors = [...sampleVisitors];
            console.log('Initialized with sample visitors:', visitors.length);
        }

        // load cards
        const storedCards = localStorage.getItem('library_cards');
        if (storedCards) {
            cards = JSON.parse(storedCards);
            console.log('Cards loaded from localStorage:', cards.length);
        } else {
            cards = [...sampleCards];
            console.log('Initialized with sample cards:', cards.length);
        }

        // save to localStorage if this is first time
        if (!storedBooks || !storedVisitors || !storedCards) {
            saveToStorage();
        }

    } catch (error) {
        console.error('Error loading from localStorage:', error);
        // if error, use sample data
        books = [...sampleBooks];
        visitors = [...sampleVisitors];
        cards = [...sampleCards];
    }
}

/*clear all data & reset*/
function resetData() {
    if (confirm('Are you sure you want to reset all data? This cannot be undone.')) {
        books = [...sampleBooks];
        visitors = [...sampleVisitors];
        cards = [...sampleCards];
        saveToStorage();
        console.log('Data reset to sample data');
        // refresh page
        location.reload();
    }
}

/*helper func to help next ID */
function getNextId(array) {
    if (array.length === 0) return 1;
    return Math.max(...array.map(item => item.id)) + 1;
}

/*helper func to find item by ID */
function findById(array, id) {
    return array.find(item => item.id === id);
}

/* export data as JSON (for backup) */
function exportData() {
    const data = {
        books: books,
        visitors: visitors,
        cards: cards,
        exportDate: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = 'library-data-backup.json';
    link.click();
    
    URL.revokeObjectURL(url);
    console.log('Data exported successfully');
}

// make functions globally available
window.saveToStorage = saveToStorage;
window.loadFromStorage = loadFromStorage;
window.resetData = resetData;
window.getNextId = getNextId;
window.findById = findById;
window.exportData = exportData;