async function handleUpload() {
    const fileInput = document.getElementById('imageInput');
    const btn = document.getElementById('btn');
    const loader = document.getElementById('loader');
    const resultArea = document.getElementById('resultArea');
    const outputImg = document.getElementById('outputImage');
    const downloadBtn = document.getElementById('downloadBtn');

    if (!fileInput.files[0]) return alert("Please select an image first!");

    // UI Updates
    btn.disabled = true;
    loader.classList.remove('hidden');
    resultArea.classList.add('hidden');

    const formData = new FormData();
    formData.append('image', fileInput.files[0]);

    try {
        const response = await fetch('/api/remove-bg', {
            method: 'POST',
            body: formData
        });

        if (!response.ok) throw new Error('Upload failed');

        const blob = await response.blob();
        const url = URL.createObjectURL(blob);

        outputImg.src = url;
        downloadBtn.href = url;
        
        resultArea.classList.remove('hidden');
    } catch (err) {
        alert("Error processing image. Check your API key.");
    } finally {
        btn.disabled = false;
        loader.classList.add('hidden');
    }
}