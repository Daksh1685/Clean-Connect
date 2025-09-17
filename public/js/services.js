document.addEventListener('DOMContentLoaded', function() {
    const serviceSearch = document.getElementById('serviceSearch');
    const filterButtons = document.querySelectorAll('.filter-button');
    const serviceCards = document.querySelectorAll('.service-card');
    const categories = document.querySelectorAll('.category');
    let activeFilter = '';

    // Initialize category visibility states
    categories.forEach(category => {
        category.dataset.visible = 'true';
    });

    // Search functionality
    serviceSearch.addEventListener('input', debounce(function(e) {
        const searchTerm = e.target.value.toLowerCase();
        filterServices(searchTerm, activeFilter);
    }, 300));

    // Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.dataset.filter;
            
            // Toggle active state
            if (activeFilter === filter) {
                activeFilter = '';
                filterButtons.forEach(btn => btn.classList.remove('active'));
            } else {
                activeFilter = filter;
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
            }

            filterServices(serviceSearch.value.toLowerCase(), activeFilter);
        });
    });

    // Filter services based on search term and category filter
    function filterServices(searchTerm, filter) {
        const noResultsMessage = document.querySelector('.no-results');
        let hasVisibleServices = false;
        
        // Reset visibility of all categories
        categories.forEach(category => {
            category.dataset.visible = 'true';
        });

        serviceCards.forEach(card => {
            const cardTitle = card.querySelector('h3').textContent.toLowerCase();
            const cardDesc = card.querySelector('p').textContent.toLowerCase();
            const cardFeatures = Array.from(card.querySelectorAll('.service-features span'))
                .map(span => span.textContent.toLowerCase())
                .join(' ');
            const cardCategory = card.closest('.category').classList[1].split('-')[0];

            const matchesSearch = searchTerm === '' || 
                cardTitle.includes(searchTerm) || 
                cardDesc.includes(searchTerm) || 
                cardFeatures.includes(searchTerm);

            const matchesFilter = filter === '' || cardCategory === filter;
            const isVisible = matchesSearch && matchesFilter;
            
            card.style.display = isVisible ? 'block' : 'none';
            if (isVisible) hasVisibleServices = true;
        });

        // Show/hide no results message
        noResultsMessage.classList.toggle('visible', !hasVisibleServices);

        // Hide empty categories
        categories.forEach(category => {
            const visibleCards = Array.from(category.querySelectorAll('.service-card'))
                .some(card => card.style.display === 'block');
            category.dataset.visible = visibleCards ? 'true' : 'false';
        });
    }

    // Debounce function
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
});