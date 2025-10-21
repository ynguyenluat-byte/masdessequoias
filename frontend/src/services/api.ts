import axios from 'axios';

const API_BASE_URL = 'https://your-api-url.com/api'; // Replace with your actual API URL

export const fetchAccommodations = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/accommodations`);
        return response.data;
    } catch (error) {
        console.error('Error fetching accommodations:', error);
        throw error;
    }
};

export const createBooking = async (bookingData) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/bookings`, bookingData);
        return response.data;
    } catch (error) {
        console.error('Error creating booking:', error);
        throw error;
    }
};