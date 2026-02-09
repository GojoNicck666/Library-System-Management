let currentVisitorSort = 'id';
let currentVisitorSearch = '';
let editingVisitorId = null;

// display function

//Main function to display visitors in the table
function displayVisitors(visitorsToDisplay = null) {
    // which visitor
    let displayData = visitorsToDisplay || visitors;
    
    // search
    if (currentVisitorSearch) {
        displayData = filterVisitors(displayData, currentVisitorSearch);
    }
    
    // sorting
    displayData = sortVisitors(displayData, currentVisitorSort);
    
    // build html to table row
    let html = '';
    displayData.forEach(visitor => {
        html += `
            <tr>
                <td>${visitor.id}</td>
                <td>${visitor.name}</td>
                <td>${visitor.phone}</td>
                <td>
                    <button type="button" class="btn-icon edit-visitor" data-id="${visitor.id}" title="Edit visitor">✏️</button>
                </td>
            </tr>
        `;
    });
    
    // show message no found
    if (html === '') {
        html = '<tr><td colspan="4" style="text-align:center;">No visitors found</td></tr>';
    }
    
    // insert html to body
    $('#visitors-table tbody').html(html);
    console.log(`Displayed ${displayData.length} visitors`);
}

//serach by name or phone
function filterVisitors(visitorsArray, searchTerm) {
    const term = searchTerm.toLowerCase();
    return visitorsArray.filter(visitor => 
        visitor.name.toLowerCase().includes(term) ||
        visitor.phone.includes(searchTerm)
    );
}

//Sort visitors by specified field
function sortVisitors(visitorsArray, sortBy) {
    const sorted = [...visitorsArray];
    
    switch(sortBy) {
        case 'name':
            sorted.sort((a, b) => a.name.localeCompare(b.name));
            break;
        default: // 'id'
            sorted.sort((a, b) => a.id - b.id);
    }
    
    return sorted;
}

// modal func
function openVisitorModal(visitorId = null) {
    editingVisitorId = visitorId;
    
    if (visitorId) {
        // edit
        const visitor = visitors.find(v => v.id === visitorId);
        if (visitor) {
            $('#visitor-modal-title').text('Edit visitor:');
            $('#visitor-name').val(visitor.name);
            $('#visitor-phone').val(visitor.phone);
        }
    } else {
        // add
        $('#visitor-modal-title').text('New visitor:');
        $('#visitor-form')[0].reset();
    }
    
    showModal('visitor-modal');
}

//Close the visitor modal
function closeVisitorModal() {
    hideModal('visitor-modal');
    editingVisitorId = null;
    $('#visitor-form')[0].reset();
}

//VALIDATION 
function validateVisitorForm(formData) {
    // Rule 1: Check all fields are filled
    if (!formData.name || !formData.phone) {
        alert('All fields are required!');
        return false;
    }
    
    // Rule 2: Validate phone number format
    // Phone must contain only: numbers (0-9), spaces, and dashes (-)
    const phoneRegex = /^[0-9\s\-]+$/;
    if (!phoneRegex.test(formData.phone)) {
        alert('Phone number must contain only numbers, spaces, and dashes!');
        return false;
    }
    
    return true;
}

// crud
//Save visitor (add new or update existing)
function saveVisitor() {
    //Collect form data
    const formData = {
        name: $('#visitor-name').val().trim(),
        phone: $('#visitor-phone').val().trim()
    };
    
    //Validate
    if (!validateVisitorForm(formData)) {
        return;
    }
    
    //Add or Update
    if (editingVisitorId) {
        // update exist viistor
        const index = visitors.findIndex(v => v.id === editingVisitorId);
        if (index !== -1) {
            visitors[index] = { 
                id: editingVisitorId,
                ...formData
            };
            console.log(`Updated visitor ID ${editingVisitorId}`);
            showMessage('Visitor updated successfully!', 'success');
        }
    } else {
        // add new visitor
        const newId = getNextId(visitors);
        visitors.push({ 
            id: newId, 
            ...formData 
        });
        console.log(`Added new visitor with ID ${newId}`);
        showMessage('Visitor added successfully!', 'success');
    }
    
    //Save to localStorage
    saveToStorage();
    
    //Refresh display
    displayVisitors();
    
    //Close modal
    closeVisitorModal();
}

// handler
$(document).ready(function() {
    console.log('Visitors module loaded');
    
    // New visitor button
    $('#new-visitor-btn').on('click', function() {
        console.log('New visitor button clicked');
        openVisitorModal(null);
    });
    
    // Edit visitor buttons (dynamic)
    $(document).on('click', '.edit-visitor', function() {
        const visitorId = parseInt($(this).data('id'));
        console.log('Edit visitor clicked, ID:', visitorId);
        openVisitorModal(visitorId);
    });
    
    // Visitor form submission
    $('#visitor-form').on('submit', function(e) {
        e.preventDefault();
        console.log('Visitor form submitted');
        saveVisitor();
    });
    
    // Close modal button
    $('#visitor-modal-close').on('click', function() {
        console.log('Close visitor modal');
        closeVisitorModal();
    });
    
    // Sort functionality
    $('#visitor-sort-select').on('change', function() {
        currentVisitorSort = $(this).val();
        console.log('Visitor sort changed to:', currentVisitorSort);
        displayVisitors();
    });
    
    $('#visitor-sort-btn').on('click', function() {
        currentVisitorSort = $('#visitor-sort-select').val();
        console.log('Visitor sort button clicked, sorting by:', currentVisitorSort);
        displayVisitors();
    });
    
    // Search functionality - real-time as user types
    $('#visitor-search').on('input', function() {
        currentVisitorSearch = $(this).val().trim();
        console.log('Visitor search:', currentVisitorSearch);
        displayVisitors();
    });
    
    // Search button
    $('#visitor-search-btn').on('click', function() {
        currentVisitorSearch = $('#visitor-search').val().trim();
        console.log('Visitor search button clicked');
        displayVisitors();
    });
});

window.displayVisitors = displayVisitors;
window.filterVisitors = filterVisitors;
window.sortVisitors = sortVisitors;
window.openVisitorModal = openVisitorModal;
window.closeVisitorModal = closeVisitorModal;