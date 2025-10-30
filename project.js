// ========================================
// SAMPLE DATA - Replace with Google Sheets API
// ========================================

const sampleBooks = [
    {
        id: 1,
        title: "The Purpose Driven Life",
        author: "Rick Warren",
        category: "purpose",
        description: "Discover God's amazing plan for your life through 40 days of spiritual growth.",
        driveId: "1ABC123",
        coverUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 300'%3E%3Crect width='200' height='300' fill='%23667eea'/%3E%3Ctext x='50%25' y='45%25' fill='white' font-size='16' text-anchor='middle' font-weight='bold'%3EThe Purpose%3C/text%3E%3Ctext x='50%25' y='55%25' fill='white' font-size='16' text-anchor='middle' font-weight='bold'%3EDriven Life%3C/text%3E%3C/svg%3E"
    },
    {
        id: 2,
        title: "The Power of Prayer",
        author: "E.M. Bounds",
        category: "prayer",
        description: "Understanding the transformative power of prayer in your daily walk with God.",
        driveId: "2DEF456",
        coverUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 300'%3E%3Crect width='200' height='300' fill='%23764ba2'/%3E%3Ctext x='50%25' y='45%25' fill='white' font-size='16' text-anchor='middle' font-weight='bold'%3EThe Power%3C/text%3E%3Ctext x='50%25' y='55%25' fill='white' font-size='16' text-anchor='middle' font-weight='bold'%3Eof Prayer%3C/text%3E%3C/svg%3E"
    },
    {
        id: 3,
        title: "Sacred Marriage",
        author: "Gary Thomas",
        category: "relationship",
        description: "What if God designed marriage to make us holy more than to make us happy?",
        driveId: "3GHI789",
        coverUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 300'%3E%3Crect width='200' height='300' fill='%23f093fb'/%3E%3Ctext x='50%25' y='45%25' fill='white' font-size='16' text-anchor='middle' font-weight='bold'%3ESacred%3C/text%3E%3Ctext x='50%25' y='55%25' fill='white' font-size='16' text-anchor='middle' font-weight='bold'%3EMarriage%3C/text%3E%3C/svg%3E"
    },
    {
        id: 4,
        title: "Victory Over the Darkness",
        author: "Neil T. Anderson",
        category: "faith",
        description: "Realize the power of your identity in Christ and overcome spiritual strongholds.",
        driveId: "4JKL012",
        coverUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 300'%3E%3Crect width='200' height='300' fill='%234facfe'/%3E%3Ctext x='50%25' y='45%25' fill='white' font-size='14' text-anchor='middle' font-weight='bold'%3EVictory Over%3C/text%3E%3Ctext x='50%25' y='55%25' fill='white' font-size='14' text-anchor='middle' font-weight='bold'%3Ethe Darkness%3C/text%3E%3C/svg%3E"
    },
    {
        id: 5,
        title: "Engineering Mathematics",
        author: "K.A. Stroud",
        category: "academics",
        description: "A comprehensive guide to engineering mathematics with practical applications.",
        driveId: "5MNO345",
        coverUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 300'%3E%3Crect width='200' height='300' fill='%2343e97b'/%3E%3Ctext x='50%25' y='45%25' fill='white' font-size='14' text-anchor='middle' font-weight='bold'%3EEngineering%3C/text%3E%3Ctext x='50%25' y='55%25' fill='white' font-size='14' text-anchor='middle' font-weight='bold'%3EMathematics%3C/text%3E%3C/svg%3E"
    },
    {
        id: 6,
        title: "In His Steps",
        author: "Charles Sheldon",
        category: "faith",
        description: "What would Jesus do? A powerful story about following Christ's example.",
        driveId: "6PQR678",
        coverUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 300'%3E%3Crect width='200' height='300' fill='%23fa709a'/%3E%3Ctext x='50%25' y='50%25' fill='white' font-size='18' text-anchor='middle' font-weight='bold'%3EIn His Steps%3C/text%3E%3C/svg%3E"
    }
];

// Notifications data
let notifications = [
    {
        id: 1,
        title: "New Book Added",
        message: "Walking in Purpose by Myles Munroe is now available in the Faith category",
        time: "2 hours ago",
        read: false
    },
    {
        id: 2,
        title: "Book of the Week",
        message: "This week's featured book: The Normal Christian Life by Watchman Nee",
        time: "1 day ago",
        read: false
    },
    {
        id: 3,
        title: "Category Update",
        message: "5 new books added to the Purpose category",
        time: "3 days ago",
        read: true
    }
];

// Current filter state
let currentFilter = 'all';

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    loadBooks();
    loadNotifications();
    initializeNavigation();
    showSubscriptionBanner();
    
    // Request browser notification permission
    requestNotificationPermission();
});

// ========================================
// BOOK MANAGEMENT
// ========================================

function loadBooks(filter = 'all') {
    const booksGrid = document.getElementById('booksGrid');
    booksGrid.innerHTML = '';
    
    const filteredBooks = filter === 'all' 
        ? sampleBooks 
        : sampleBooks.filter(book => book.category === filter);
    
    if (filteredBooks.length === 0) {
        booksGrid.innerHTML = '<p style="text-align: center; color: #666; grid-column: 1/-1;">No books found in this category.</p>';
        return;
    }
    
    filteredBooks.forEach(book => {
        const bookCard = createBookCard(book);
        booksGrid.appendChild(bookCard);
    });
}

function createBookCard(book) {
    const card = document.createElement('div');
    card.className = 'book-card';
    card.innerHTML = `
        <img src="${book.coverUrl}" alt="${book.title}" class="book-cover">
        <div class="book-info">
            <h3 class="book-title">${book.title}</h3>
            <p class="book-author">by ${book.author}</p>
            <span class="book-category">${formatCategory(book.category)}</span>
            <p class="book-description">${book.description}</p>
            <button class="btn-view" onclick="viewBook('${book.driveId}', '${book.title}')">
                <i class="fas fa-book-open"></i> View Book
            </button>
        </div>
    `;
    return card;
}

function formatCategory(category) {
    const categories = {
        'purpose': 'Purpose',
        'prayer': 'Spiritual/Prayer',
        'relationship': 'Relationship/Marriage',
        'faith': 'Faith',
        'academics': 'Academics'
    };
    return categories[category] || category;
}

function filterCategory(category) {
    currentFilter = category;
    loadBooks(category);
    
    // Update active filter button
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Scroll to library section
    document.getElementById('library').scrollIntoView({ behavior: 'smooth' });
}

function searchBooks() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const booksGrid = document.getElementById('booksGrid');
    booksGrid.innerHTML = '';
    
    const filteredBooks = sampleBooks.filter(book => 
        book.title.toLowerCase().includes(searchTerm) ||
        book.author.toLowerCase().includes(searchTerm) ||
        book.description.toLowerCase().includes(searchTerm)
    );
    
    if (filteredBooks.length === 0) {
        booksGrid.innerHTML = '<p style="text-align: center; color: #666; grid-column: 1/-1;">No books found matching your search.</p>';
        return;
    }
    
    filteredBooks.forEach(book => {
        const bookCard = createBookCard(book);
        booksGrid.appendChild(bookCard);
    });
    
    // Scroll to results
    document.getElementById('library').scrollIntoView({ behavior: 'smooth' });
}

function viewBook(driveId, title) {
    // Convert Google Drive link to embedded viewer
    // Format: https://drive.google.com/file/d/FILE_ID/preview
    const embedUrl = `https://drive.google.com/file/d/${driveId}/preview`;
    
    const viewer = document.getElementById('bookViewer');
    const iframe = document.getElementById('viewerIframe');
    
    iframe.src = embedUrl;
    viewer.classList.add('show');
    
    // Track book view (can be sent to analytics)
    console.log(`Book viewed: ${title}`);
}

function closeBookViewer() {
    const viewer = document.getElementById('bookViewer');
    const iframe = document.getElementById('viewerIframe');
    
    viewer.classList.remove('show');
    iframe.src = '';
}

// ========================================
// NOTIFICATION SYSTEM
// ========================================

function loadNotifications() {
    const notificationList = document.getElementById('notificationList');
    const badge = document.getElementById('notificationBadge');
    
    notificationList.innerHTML = '';
    
    if (notifications.length === 0) {
        notificationList.innerHTML = '<div style="padding: 2rem; text-align: center; color: #999;">No notifications</div>';
        badge.style.display = 'none';
        return;
    }
    
    const unreadCount = notifications.filter(n => !n.read).length;
    badge.textContent = unreadCount;
    badge.style.display = unreadCount > 0 ? 'flex' : 'none';
    
    notifications.forEach(notification => {
        const item = document.createElement('div');
        item.className = `notification-item ${!notification.read ? 'unread' : ''}`;
        item.innerHTML = `
            <h4>${notification.title}</h4>
            <p>${notification.message}</p>
            <div class="notification-time">${notification.time}</div>
        `;
        item.onclick = () => markAsRead(notification.id);
        notificationList.appendChild(item);
    });
}

function toggleNotifications() {
    const dropdown = document.getElementById('notificationDropdown');
    dropdown.classList.toggle('show');
}

function markAsRead(notificationId) {
    const notification = notifications.find(n => n.id === notificationId);
    if (notification) {
        notification.read = true;
        loadNotifications();
    }
}

function clearAllNotifications() {
    notifications = [];
    loadNotifications();
    toggleNotifications();
}

function addNotification(title, message) {
    const newNotification = {
        id: Date.now(),
        title: title,
        message: message,
        time: 'Just now',
        read: false
    };
    
    notifications.unshift(newNotification);
    loadNotifications();
    
    // Show browser notification if permission granted
    showBrowserNotification(title, message);
}

// ========================================
// BROWSER PUSH NOTIFICATIONS
// ========================================

function requestNotificationPermission() {
    if ('Notification' in window && Notification.permission === 'default') {
        setTimeout(() => {
            Notification.requestPermission().then(permission => {
                if (permission === 'granted') {
                    console.log('Notification permission granted');
                }
            });
        }, 5000); // Ask after 5 seconds
    }
}

function showBrowserNotification(title, message) {
    if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(title, {
            body: message,
            icon: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect width="100" height="100" fill="%23667eea"/%3E%3Ctext x="50" y="60" fill="white" font-size="40" text-anchor="middle"%3E📚%3C/text%3E%3C/svg%3E'
        });
    }
}

// ========================================
// EMAIL SUBSCRIPTION
// ========================================

function showSubscriptionBanner() {
    // Show banner after 10 seconds if user hasn't subscribed
    setTimeout(() => {
        const hasSubscribed = localStorage.getItem('emailSubscribed');
        if (!hasSubscribed) {
            document.getElementById('subscriptionBanner').classList.add('show');
        }
    }, 10000);
}

function closeBanner() {
    document.getElementById('subscriptionBanner').classList.remove('show');
}

function openSubscriptionModal() {
    document.getElementById('subscriptionModal').classList.add('show');
    closeBanner();
}

function closeSubscriptionModal() {
    document.getElementById('subscriptionModal').classList.remove('show');
}

function subscribeEmail(event) {
    event.preventDefault();
    
    const name = document.getElementById('subName').value;
    const email = document.getElementById('subEmail').value;
    
    // In production, send this to your email service (Mailchimp, ConvertKit, etc.)
    console.log('New subscription:', { name, email });
    
    // Store subscription status
    localStorage.setItem('emailSubscribed', 'true');
    
    // Show success message
    alert('🎉 Successfully subscribed! You\'ll receive notifications about new books.');
    
    closeSubscriptionModal();
    
    // Add welcome notification
    addNotification(
        'Welcome to STASC E-Library!',
        'Thank you for subscribing. You\'ll receive updates about new books and featured reads.'
    );
}

// ========================================
// BOOK SUBMISSION (GOOGLE FORM)
// ========================================

function submitBookForm(event) {
    event.preventDefault();
    
    const formData = {
        title: document.getElementById('bookTitle').value,
        author: document.getElementById('bookAuthor').value,
        category: document.getElementById('bookCategory').value,
        description: document.getElementById('bookDescription').value,
        coverLink: document.getElementById('bookCoverLink').value,
        fileLink: document.getElementById('bookFileLink').value,
        uploaderName: document.getElementById('uploaderName').value,
        uploaderEmail: document.getElementById('uploaderEmail').value,
        timestamp: new Date().toISOString()
    };
    
    // Convert Google Drive links to proper format
    formData.coverLink = convertDriveLink(formData.coverLink);
    formData.fileLink = convertDriveLink(formData.fileLink);
    
    // In production, submit to Google Form or Google Sheets
    // Example: Use Google Apps Script Web App or Sheets API
    submitToGoogleForm(formData);
    
    // Show success message
    alert('✅ Book submission received! Your submission will be reviewed by the admin. You\'ll receive an email notification once approved.');
    
    // Reset form
    document.getElementById('uploadForm').reset();
    
    // Add notification for admin
    addNotification(
        'New Book Submission',
        `${formData.uploaderName} submitted "${formData.title}" for review`
    );
}

function convertDriveLink(link) {
    // Convert various Google Drive link formats to direct view link
    // Example: https://drive.google.com/file/d/FILE_ID/view?usp=sharing
    // To: https://drive.google.com/uc?export=view&id=FILE_ID
    
    const fileIdMatch = link.match(/\/d\/([a-zA-Z0-9_-]+)/);
    if (fileIdMatch) {
        return `https://drive.google.com/uc?export=view&id=${fileIdMatch[1]}`;
    }
    return link;
}

function submitToGoogleForm(data) {
    // This is a placeholder for Google Form submission
    // In production, you would:
    // 1. Create a Google Form
    // 2. Get the form action URL
    // 3. Submit data using fetch() or create a Google Apps Script Web App
    
    console.log('Submitting to Google Form:', data);
    
    // Example Google Form submission structure:
    /*
    const formUrl = 'YOUR_GOOGLE_FORM_ACTION_URL';
    const formData = new FormData();
    formData.append('entry.FIELD_ID_1', data.title);
    formData.append('entry.FIELD_ID_2', data.author);
    // ... add more fields
    
    fetch(formUrl, {
        method: 'POST',
        body: formData,
        mode: 'no-cors'
    });
    */
}

// ========================================
// NAVIGATION
// ========================================

function initializeNavigation() {
    // Mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('show');
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
            
            // Update active link
            document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
            this.classList.add('active');
            
            // Close mobile menu
            navLinks.classList.remove('show');
        });
    });
    
    // Close notification dropdown when clicking outside
    document.addEventListener('click', function(event) {
        const dropdown = document.getElementById('notificationDropdown');
        const bell = document.querySelector('.notification-bell');
        
        if (!dropdown.contains(event.target) && !bell.contains(event.target)) {
            dropdown.classList.remove('show');
        }
    });
}

// ========================================
// GOOGLE SHEETS INTEGRATION (OPTIONAL)
// ========================================

// This function would fetch books from Google Sheets
async function fetchBooksFromGoogleSheets() {
    // Example using Google Sheets API
    // You'll need to set up API credentials and enable the Sheets API
    
    /*
    const SHEET_ID = 'YOUR_GOOGLE_SHEET_ID';
    const API_KEY = 'YOUR_API_KEY';
    const RANGE = 'Books!A2:H'; // Adjust range as needed
    
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${RANGE}?key=${API_KEY}`;
    
    try {
        const response = await fetch(url);
        const data = await response.json();
        
        const books = data.values.map((row, index) => ({
            id: index + 1,
            title: row[0],
            author: row[1],
            category: row[2],
            description: row[3],
            coverUrl: row[4],
            driveId: row[5],
            dateAdded: row[6],
            uploadedBy: row[7]
        }));
        
        return books;
    } catch (error) {
        console.error('Error fetching books:', error);
        return sampleBooks; // Fallback to sample data
    }
    */
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Format date for notifications
function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    if (diffInHours < 48) return 'Yesterday';
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} days ago`;
}

// Close modals when clicking outside
window.onclick = function(event) {
    const subscriptionModal = document.getElementById('subscriptionModal');
    if (event.target === subscriptionModal) {
        closeSubscriptionModal();
    }
}

// Simulate new book notification (for demo purposes)
// In production, this would be triggered by admin approval
setTimeout(() => {
    addNotification(
        'New Academic Book Added',
        'Engineering Mechanics by R.C. Hibbeler is now available in the Academics category'
    );
}, 30000); // After 30 seconds