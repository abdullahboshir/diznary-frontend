export const sendContactMessage = async (data: {
    name: string;
    email: string;
    subject: string;
    message: string;
}) => {
    // Hardcoded for debugging to rule out Env var issues
    const backendUrl = 'http://localhost:5001/api/v1';
    console.log('Sending contact request to:', `${backendUrl}/contact`);
    const response = await fetch(`${backendUrl}/contact`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || 'Failed to send message');
    }

    return result;
};
