// Components Page JavaScript

// Store news items in localStorage
let newsItems = JSON.parse(localStorage.getItem('nestleNews')) || [];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    loadExistingNews();
    setupAdminPanel();
    addDemoAnimations();
});

// Toggle Admin Panel visibility
function toggleAdminPanel() {
    const adminPanel = document.getElementById('adminPanel');
    const adminForm = adminPanel.querySelector('.admin-form');
    
    if (adminForm.style.display === 'none' || adminForm.style.display === '') {
        adminForm.style.display = 'grid';
        adminPanel.querySelector('.toggle-admin').textContent = '🔽';
    } else {
        adminForm.style.display = 'none';
        adminPanel.querySelector('.toggle-admin').textContent = '🔧';
    }
}

// Setup Admin Panel functionality
function setupAdminPanel() {
    const newsForm = document.getElementById('newsForm');
    
    newsForm.addEventListener('submit', function(e) {
        e.preventDefault();
        addNews();
    });
    
    // Initially hide the admin form
    const adminForm = document.querySelector('.admin-form');
    adminForm.style.display = 'none';
}

// Add new news item
function addNews() {
    const title = document.getElementById('newsTitle').value;
    const content = document.getElementById('newsContent').value;
    const imageUrl = document.getElementById('newsImage').value;
    const category = document.getElementById('newsCategory').value;
    
    if (!title || !content) {
        alert('❌ Please fill in title and content!');
        return;
    }
    
    const newsItem = {
        id: Date.now(),
        title: title,
        content: content,
        image: imageUrl || './image/water.jpg', // Default image if none provided
        category: category,
        date: new Date().toISOString().split('T')[0],
        dateFormatted: new Date().toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        })
    };
    
    newsItems.unshift(newsItem); // Add to beginning of array
    localStorage.setItem('nestleNews', JSON.stringify(newsItems));
    
    displayNews();
    clearForm();
    showSuccessMessage('✅ News added successfully!');
}

// Display news items
function displayNews() {
    const newsGrid = document.getElementById('newsGrid');
    
    // Clear existing news (except sample)
    const dynamicNews = newsGrid.querySelectorAll('.news-item:not(.sample)');
    dynamicNews.forEach(item => item.remove());
    
    // Add new news items
    newsItems.forEach(item => {
        const newsElement = createNewsElement(item);
        newsGrid.insertBefore(newsElement, newsGrid.firstChild);
    });
}

// Create news element
function createNewsElement(item) {
    const newsDiv = document.createElement('div');
    newsDiv.className = 'news-item fade-in';
    newsDiv.innerHTML = `
        <img src="${item.image}" alt="${item.title}" onerror="this.src='./image/water.jpg'">
        <div class="news-content">
            <span class="news-category">${item.category}</span>
            <h3>${item.title}</h3>
            <p>${item.content}</p>
            <time datetime="${item.date}">${item.dateFormatted}</time>
            <button class="btn-danger delete-news" onclick="deleteNews(${item.id})" style="margin-top: 10px; padding: 5px 10px; font-size: 12px;">
                🗑️ Delete
            </button>
        </div>
    `;
    return newsDiv;
}

// Delete news item
function deleteNews(id) {
    if (confirm('Are you sure you want to delete this news item?')) {
        newsItems = newsItems.filter(item => item.id !== id);
        localStorage.setItem('nestleNews', JSON.stringify(newsItems));
        displayNews();
        showSuccessMessage('🗑️ News deleted successfully!');
    }
}

// Load existing news from localStorage
function loadExistingNews() {
    if (newsItems.length > 0) {
        displayNews();
    }
}

// Clear form after submission
function clearForm() {
    document.getElementById('newsForm').reset();
}

// Show success message
function showSuccessMessage(message) {
    const successDiv = document.createElement('div');
    successDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 1000;
        font-weight: bold;
    `;
    successDiv.textContent = message;
    document.body.appendChild(successDiv);
    
    setTimeout(() => {
        successDiv.remove();
    }, 3000);
}

// Add demo animations
function addDemoAnimations() {
    // Add pulse animation to admin panel
    const adminPanel = document.getElementById('adminPanel');
    adminPanel.classList.add('pulse');
    
    setTimeout(() => {
        adminPanel.classList.remove('pulse');
    }, 4000);
    
    // Add hover effects to component frames
    const componentFrames = document.querySelectorAll('.component-frame');
    componentFrames.forEach((frame, index) => {
        setTimeout(() => {
            frame.classList.add('fade-in');
        }, index * 200);
    });
}

// Export to main site functionality
function exportToMainSite() {
    const exportData = {
        news: newsItems,
        exportDate: new Date().toISOString(),
        totalItems: newsItems.length
    };
    
    // This would typically send data to a server
    console.log('Exporting data to main site:', exportData);
    
    // For demo purposes, store in a different localStorage key
    localStorage.setItem('nestleExportedNews', JSON.stringify(exportData));
    
    showSuccessMessage('📤 News exported to main site!');
}

// Import sample news data
function importSampleData() {
    const sampleNews = [
        {
            id: Date.now() + 1,
            title: "New Hydration Guidelines for Athletes",
            content: "Recent studies show optimal hydration strategies for peak athletic performance during endurance events.",
            image: "./image/sports-and-water.jfif",
            category: "sports",
            date: "2025-10-30",
            dateFormatted: "October 30, 2025"
        },
        {
            id: Date.now() + 2,
            title: "Vittel Partners with Tour de France 2025",
            content: "Nestlé's Vittel brand continues its partnership with Tour de France, providing hydration support to cyclists and spectators.",
            image: "./image/velosport nad water.jpg",
            category: "tour-de-france",
            date: "2025-10-28",
            dateFormatted: "October 28, 2025"
        },
        {
            id: Date.now() + 3,
            title: "The Science of Natural Water Sources",
            content: "Exploring the benefits of natural spring water and its role in maintaining optimal health and hydration.",
            image: "./image/natural-water.jpg",
            category: "hydration",
            date: "2025-10-25",
            dateFormatted: "October 25, 2025"
        }
    ];
    
    newsItems = [...sampleNews, ...newsItems];
    localStorage.setItem('nestleNews', JSON.stringify(newsItems));
    displayNews();
    showSuccessMessage('📥 Sample data imported!');
}

// Add export and import buttons to admin panel
document.addEventListener('DOMContentLoaded', function() {
    const adminForm = document.querySelector('.admin-form');
    
    const exportBtn = document.createElement('button');
    exportBtn.type = 'button';
    exportBtn.className = 'btn-success';
    exportBtn.textContent = '📤 Export to Main Site';
    exportBtn.onclick = exportToMainSite;
    
    const importBtn = document.createElement('button');
    importBtn.type = 'button';
    importBtn.className = 'btn-warning';
    importBtn.textContent = '📥 Import Sample Data';
    importBtn.onclick = importSampleData;
    
    adminForm.appendChild(exportBtn);
    adminForm.appendChild(importBtn);
});

// Mini slider functionality
document.addEventListener('DOMContentLoaded', function() {
    const miniSliderLinks = document.querySelectorAll('.mini-slider nav a');
    
    miniSliderLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active from all images
            const allImages = document.querySelectorAll('.mini-slider img');
            allImages.forEach(img => img.style.opacity = '0');
            
            // Show target image
            const targetId = this.getAttribute('href');
            const targetImage = document.querySelector(targetId);
            if (targetImage) {
                targetImage.style.opacity = '1';
            }
        });
    });
});