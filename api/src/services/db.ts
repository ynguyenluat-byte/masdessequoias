import { Pool } from 'pg';
import { Booking } from '../models/booking';

// Database connection configuration
const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: Number(process.env.DB_PORT),
});

// Function to get all accommodations
export const getAccommodations = async () => {
    const client = await pool.connect();
    try {
        const res = await client.query('SELECT * FROM accommodations');
        return res.rows;
    } finally {
        client.release();
    }
};

// Function to create a new booking
export const createBooking = async (booking: Booking) => {
    const client = await pool.connect();
    try {
        const res = await client.query(
            'INSERT INTO bookings (name, email, accommodation_id, start_date, end_date) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [booking.name, booking.email, booking.accommodationId, booking.startDate, booking.endDate]
        );
        return res.rows[0];
    } finally {
        client.release();
    }
};