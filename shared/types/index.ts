export interface Accommodation {
    id: string;
    name: string;
    description: string;
    price: number;
    availableDates: Date[];
}

export interface Booking {
    id: string;
    accommodationId: string;
    userId: string;
    startDate: Date;
    endDate: Date;
    totalPrice: number;
}

export interface User {
    id: string;
    name: string;
    email: string;
    phoneNumber?: string;
}