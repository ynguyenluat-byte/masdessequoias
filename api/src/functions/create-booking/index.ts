import { AzureFunction, Context, HttpRequest } from "@azure/functions";
import { Booking } from "../../models/booking";
import { createBooking } from "../../services/db";

const createBookingFunction: AzureFunction = async (context: Context, req: HttpRequest): Promise<void> => {
    context.log('Creating a new booking.');

    const bookingData: Booking = req.body;

    if (!bookingData || !bookingData.name || !bookingData.date || !bookingData.accommodationId) {
        context.res = {
            status: 400,
            body: "Please provide all required booking details."
        };
        return;
    }

    try {
        const newBooking = await createBooking(bookingData);
        context.res = {
            status: 201,
            body: newBooking
        };
    } catch (error) {
        context.log.error('Error creating booking:', error);
        context.res = {
            status: 500,
            body: "An error occurred while creating the booking."
        };
    }
};

export default createBookingFunction;