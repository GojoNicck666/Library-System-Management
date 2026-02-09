$(document).ready(function() {
    console.log('Library Management System initialized');
    
    // load data from storage
    loadFromStorage();
    
    // show book site
    showTab('books');
    
    // set up switching tab
    setupTabSwitching();
    
    // set up close handler
    setupModalHandlers();
});

// set up tab switching func
function setupTabSwitching() {
    $('.nav-tab').on('click', function() {
        const tab = $(this).data('tab');
        showTab(tab);
    });
}

//Show the specified tab and hide others
function showTab(tabName) {
    // Update active tab btn
    $('.nav-tab').removeClass('active');
    $(`.nav-tab[data-tab="${tabName}"]`).addClass('active');
    
    // Hide all sections
    $('.section').removeClass('active');
    
    // Show the selected section
    $(`#${tabName}-section`).addClass('active');
    
    // Refresh the data display for the active tab
    switch(tabName) {
        case 'books':
            if (typeof displayBooks === 'function') {
                displayBooks();
            }
            break;
        case 'visitors':
            if (typeof displayVisitors === 'function') {
                displayVisitors();
            }
            break;
        case 'cards':
            if (typeof displayCards === 'function') {
                displayCards();
            }
            break;
        case 'statistics':
            if (typeof displayStatistics === 'function') {
                displayStatistics();
            }
            break;
    }
    
    console.log(`Switched to ${tabName} tab`);
}

//Set up modal open/close handlers
function setupModalHandlers() {
    // Close modals when clicking the X btn
    $('.close-btn').on('click', function() {
        $(this).closest('.modal').removeClass('show').hide();
    });
    
    // Close modals when clicking outside the modal content
    $('.modal').on('click', function(e) {
        if ($(e.target).hasClass('modal')) {
            $(this).removeClass('show').hide();
        }
    });
    
    // Prevent modal from closing when clicking inside modal content
    $('.modal-content').on('click', function(e) {
        e.stopPropagation();
    });
    
    // Close modal with Escape key
    $(document).on('keydown', function(e) {
        if (e.key === 'Escape') {
            $('.modal').removeClass('show').hide();
        }
    });
}

// shoq modal
function showModal(modalId) {
    $(`#${modalId}`).addClass('show').show();
}

//hide modal
function hideModal(modalId) {
    $(`#${modalId}`).removeClass('show').hide();
}

//Show success message
function showMessage(message, type = 'success') {
    // Remove any existing messages
    $('.message').remove();
    
    // Create message element
    const messageClass = type === 'success' ? 'message-success' : 'message-error';
    const messageHtml = `
        <div class="message ${messageClass}">
            ${message}
        </div>
    `;
    
    // Add message to page
    $('.content').prepend(messageHtml);
    
    // Auto-remove after 3 seconds
    setTimeout(function() {
        $('.message').fadeOut(300, function() {
            $(this).remove();
        });
    }, 3000);
}

//Format date to DD.MM.YYYY
function formatDate(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
}

//Get today's date in YYYY-MM-DD format
function getTodayDate() {
    return new Date().toISOString().split('T')[0];
}

// Validate that a value is not empty
function validateRequired(value, fieldName) {
    if (!value || value.trim() === '') {
        alert(`${fieldName} is required`);
        return false;
    }
    return true;
}
//Validate that a number is not negative
function validateNonNegative(value, fieldName) {
    if (value < 0) {
        alert(`${fieldName} cannot be negative`);
        return false;
    }
    return true;
}

window.showTab = showTab;
window.showModal = showModal;
window.hideModal = hideModal;
window.showMessage = showMessage;
window.formatDate = formatDate;
window.getTodayDate = getTodayDate;
window.validateRequired = validateRequired;
window.validateNonNegative = validateNonNegative;