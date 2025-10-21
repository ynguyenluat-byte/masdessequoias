import React, { useState } from 'react';

const BookingForm = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [checkInDate, setCheckInDate] = useState('');
    const [checkOutDate, setCheckOutDate] = useState('');
    const [guests, setGuests] = useState(1);

    const handleSubmit = (e) => {
        e.preventDefault();
        const bookingDetails = {
            name,
            email,
            checkInDate,
            checkOutDate,
            guests,
        };
        // Call API to submit bookingDetails
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Name:</label>
                <input 
                    type="text" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                    required 
                />
            </div>
            <div>
                <label>Email:</label>
                <input 
                    type="email" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    required 
                />
            </div>
            <div>
                <label>Check-in Date:</label>
                <input 
                    type="date" 
                    value={checkInDate} 
                    onChange={(e) => setCheckInDate(e.target.value)} 
                    required 
                />
            </div>
            <div>
                <label>Check-out Date:</label>
                <input 
                    type="date" 
                    value={checkOutDate} 
                    onChange={(e) => setCheckOutDate(e.target.value)} 
                    required 
                />
            </div>
            <div>
                <label>Number of Guests:</label>
                <input 
                    type="number" 
                    value={guests} 
                    onChange={(e) => setGuests(e.target.value)} 
                    min="1" 
                    required 
                />
            </div>
            <button type="submit">Book Now</button>
        </form>
    );
};

export default BookingForm;