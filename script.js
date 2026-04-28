document.addEventListener('DOMContentLoaded', () => {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeLightbox = document.querySelector('.close-lightbox');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    // Create an array of currently visible items for lightbox navigation
    let currentFilteredItems = Array.from(galleryItems);
    let currentIndex = 0;

    // --- Filtering Logic ---
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            // Filter items with simple animation logic
            galleryItems.forEach(item => {
                // Add an inline style to trigger a reflow and opacity transition
                item.style.opacity = '0';
                item.style.transform = 'scale(0.9)';
                
                setTimeout(() => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.classList.remove('hide');
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        item.classList.add('hide');
                    }
                }, 300); // Wait for fade out
            });

            // Update current visible items array for lightbox
            setTimeout(() => {
                if (filterValue === 'all') {
                    currentFilteredItems = Array.from(galleryItems);
                } else {
                    currentFilteredItems = Array.from(galleryItems).filter(item => 
                        item.getAttribute('data-category') === filterValue
                    );
                }
            }, 300);
        });
    });

    // --- Lightbox Logic ---
    
    // Open Lightbox
    galleryItems.forEach((item) => {
        const viewBtn = item.querySelector('.view-btn');
        const img = item.querySelector('.gallery-img');
        
        // Allow clicking either the view button or the image directly
        const openLightboxEvent = () => {
            const imgSrc = img.getAttribute('src');
            const imgAlt = img.getAttribute('alt');
            
            lightboxImg.setAttribute('src', imgSrc);
            lightboxImg.setAttribute('alt', imgAlt);
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scrolling
            
            // Find index of clicked item in the currently filtered array
            currentIndex = currentFilteredItems.indexOf(item);
        };

        viewBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent double trigger if clicking near img
            openLightboxEvent();
        });
        
        img.parentElement.addEventListener('click', openLightboxEvent);
    });

    // Close Lightbox
    const closeLightboxFunc = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto'; // Re-enable scrolling
        
        // Clear src after fade out to prevent visual jump
        setTimeout(() => {
            lightboxImg.setAttribute('src', '');
        }, 400);
    };

    closeLightbox.addEventListener('click', closeLightboxFunc);
    
    // Close when clicking overlay
    document.querySelector('.lightbox-overlay').addEventListener('click', closeLightboxFunc);

    // Navigation function
    const navigateLightbox = (direction) => {
        if (currentFilteredItems.length <= 1) return;

        if (direction === 'next') {
            currentIndex = (currentIndex + 1) % currentFilteredItems.length;
        } else if (direction === 'prev') {
            currentIndex = (currentIndex - 1 + currentFilteredItems.length) % currentFilteredItems.length;
        }

        // Get the next image
        const nextItem = currentFilteredItems[currentIndex];
        const nextImg = nextItem.querySelector('.gallery-img');
        
        // Simple fade effect during navigation
        lightboxImg.style.opacity = '0';
        setTimeout(() => {
            lightboxImg.setAttribute('src', nextImg.getAttribute('src'));
            lightboxImg.setAttribute('alt', nextImg.getAttribute('alt'));
            lightboxImg.style.opacity = '1';
        }, 200);
    };

    // Next/Prev Buttons
    nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        navigateLightbox('next');
    });
    
    prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        navigateLightbox('prev');
    });

    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') {
            closeLightboxFunc();
        } else if (e.key === 'ArrowRight') {
            navigateLightbox('next');
        } else if (e.key === 'ArrowLeft') {
            navigateLightbox('prev');
        }
    });
});
