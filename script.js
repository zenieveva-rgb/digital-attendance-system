function generateQR() {
    const lrnInput = document.getElementById('lrn').value;
    const qrcodeDiv = document.getElementById('qrcode');
    const placeholder = document.getElementById('placeholder-text');

    // Validation: Only numbers and exactly 12 digits
    const lrnPattern = /^\d{12}$/;

    if (!lrnPattern.test(lrnInput)) {
        showError();
        return; // Stop generation
    }

    // Clear previous QR
    qrcodeDiv.innerHTML = "";
    placeholder.style.display = "none";

    // Combine all info for the QR
    const qrData = `LRN: ${lrnInput} | Name: ${document.getElementById('fullname').value}`;

    // Generate QR
    const qrcode = new QRCode(qrcodeDiv, {
        text: qrData,
        width: 256,
        height: 256,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });

    // Automatic Download (Wait a moment for the canvas to render)
    setTimeout(() => {
        const qrImage = qrcodeDiv.querySelector('img').src;
        const downloadLink = document.createElement("a");
        downloadLink.href = qrImage;
        downloadLink.download = `${lrnInput}_QR.png`;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
    }, 500);
}

function showError() {
    const overlay = document.getElementById('errorOverlay');
    overlay.classList.add('active');
}

function closeError() {
    document.getElementById('errorOverlay').classList.remove('active');
}