document.getElementById('donorForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent page reload

    // Get values
    const name = document.getElementById('name').value;
    const bloodGroup = document.getElementById('bloodGroup').value;
    const lastDonation = document.getElementById('lastDonation').value;

    // Show success message
    const alertBox = document.getElementById('alertMessage');
    alertBox.textContent = `Success! ${name} (${bloodGroup}) registered. Last donation: ${lastDonation}`;
    alertBox.classList.remove('hidden');

    // Clear form
    document.getElementById('donorForm').reset();
});