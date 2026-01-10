/**
 * MatchaNearMe - Parody script
 * Logic: Intercepts user actions, shows fake loading, then displays an error modal.
 */

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const locationBtn = document.getElementById('locationBtn');
    const loadingOverlay = document.getElementById('loadingOverlay');
    const errorModal = document.getElementById('errorModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    
    // Fake Action Handler
    function triggerFakeAction() {
        // 1. Show Loading Spinner
        loadingOverlay.classList.remove('hidden');
        loadingOverlay.classList.add('active');

        // 2. Wait for a random time between 500ms and 1500ms
        const delay = Math.floor(Math.random() * 1000) + 500;

        setTimeout(() => {
            // 3. Hide Loading Spinner
            loadingOverlay.classList.remove('active');
            loadingOverlay.classList.add('hidden');

            // 4. Show Error Modal
            errorModal.classList.remove('hidden');
            errorModal.classList.add('active');
        }, delay);
    }

    // Close Modal Handler
    function closeModal() {
        errorModal.classList.remove('active');
        // Wait for transition to finish before adding hidden class (optional for better CSS handling, but simple here)
        setTimeout(() => {
            errorModal.classList.add('hidden');
        }, 300); // match CSS transition time
    }

    // Event Listeners

    // Search Button Click
    searchBtn.addEventListener('click', (e) => {
        e.preventDefault();
        triggerFakeAction();
    });

    // Enter Key on Search Input
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            triggerFakeAction();
        }
    });

    // Location Button Click
    locationBtn.addEventListener('click', (e) => {
        e.preventDefault(); // Stop actual browser location prompt if we were using a real one
        triggerFakeAction();
    });

    // Close Modal Button
    closeModalBtn.addEventListener('click', closeModal);

    // Close modal if clicking outside the modal content
    errorModal.addEventListener('click', (e) => {
        if (e.target === errorModal) {
            closeModal();
        }
    });
});
