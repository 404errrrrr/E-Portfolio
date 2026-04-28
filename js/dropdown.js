document.addEventListener('DOMContentLoaded', function() {
    // Getting all dropdown toggles
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
    
    // Add click event listener to each toggle
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            // Responsive
            if (window.innerWidth <= 768) {
                e.preventDefault();
                
                this.parentElement.classList.toggle('active');
                
                // Finding the dropdown menu
                const dropdownMenu = this.nextElementSibling;
                
                // Visibility
                if (dropdownMenu.style.visibility === 'visible') {
                    dropdownMenu.style.visibility = 'hidden';
                    dropdownMenu.style.maxHeight = '0';
                } else {
                    dropdownMenu.style.visibility = 'visible';
                    dropdownMenu.style.maxHeight = dropdownMenu.scrollHeight + 'px';
                }
            }
        });
    });
    
    // Adding CSS for active state
    const style = document.createElement('style');
    style.textContent = `
        @media (max-width: 768px) {
            .dropdown.active .dropdown-toggle::after {
                transform: translateY(-50%) rotate(180deg);
            }
        }
    `;
    document.head.appendChild(style);
});