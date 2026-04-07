const multer = require('multer');
const axios = require('axios');
const FormData = require('form-data');

// Helper to handle the file upload in a serverless environment
const upload = multer().single('image');

export default async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).send('Method Not Allowed');

    upload(req, res, async (err) => {
        try {
            const formData = new FormData();
            formData.append('image_file', req.file.buffer);
            formData.append('size', 'auto');

            const response = await axios.post('https://api.remove.bg/v1.0/removebg', formData, {
                headers: {
                    ...formData.getHeaders(),
                    'X-Api-Key': process.env.REMOVE_BG_KEY,
                },
                responseType: 'arraybuffer'
            });

            res.setHeader('Content-Type', 'image/png');
            return res.send(response.data);
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    });
}