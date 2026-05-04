     let currentPage = 'home';
        let autoChangeInterval;

        function navigateTo(page) {
            // Hide all pages
            document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
            
            // Show selected page
            document.getElementById(page).classList.add('active');
            currentPage = page;
            
            // Reset auto-change timer
            clearInterval(autoChangeInterval);
            startAutoChange();
        }

        function autoChangePage() {
            const pages = ['home', 'about', 'education', 'skills', 'projects', 'contact'];
            const currentIndex = pages.indexOf(currentPage);
            const nextIndex = (currentIndex + 1) % pages.length;
            navigateTo(pages[nextIndex]);
        }

        function startAutoChange() {
            autoChangeInterval = setInterval(autoChangePage, 2000);
        }

        // Start auto-change on page load
        startAutoChange();

        // Stop auto-change when user manually navigates
        document.querySelectorAll('nav a, .btn').forEach(element => {
            element.addEventListener('click', () => {
                clearInterval(autoChangeInterval);
                setTimeout(startAutoChange, 10000); // Resume after 10 seconds of inactivity
            });
        });
