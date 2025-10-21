export interface Booking {
    id?: string;
    accommodationId: string;
    userId: string;
    startDate: Date;
    endDate: Date;
    numberOfGuests: number;
    specialRequests?: string;
    createdAt?: Date;
    updatedAt?: Date;
}