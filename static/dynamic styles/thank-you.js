document.addEventListener('DOMContentLoaded', function() {
    const bookingData = JSON.parse(sessionStorage.getItem('bookingDetails'));

    if (!bookingData) {
        window.location.href = "index.html";
        return;
    }

    const summaryHTML = `
        <p><strong>Service:</strong> ${bookingData.service} - ${bookingData.option}</p>
        <p><strong>Price:</strong> ${bookingData.price}</p>
        <p><strong>Duration:</strong> ${bookingData.duration}</p>
        <p><strong>When:</strong> ${bookingData.date} at ${bookingData.time}</p>
        <p><strong>Customer:</strong> ${bookingData.name}</p>
        <p><strong>Contact:</strong> ${bookingData.phone} | ${bookingData.email}</p>
        ${bookingData.notes ? `<p><strong>Notes:</strong> ${bookingData.notes}</p>` : ''}
    `;

    document.getElementById('summary-content').innerHTML = summaryHTML;
    sessionStorage.removeItem('bookingDetails');
});