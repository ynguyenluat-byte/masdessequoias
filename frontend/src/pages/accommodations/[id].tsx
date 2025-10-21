import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Layout from '../../components/Layout';
import BookingForm from '../../components/BookingForm';
import { fetchAccommodationById } from '../../services/api';

const AccommodationDetail = () => {
    const router = useRouter();
    const { id } = router.query;
    const [accommodation, setAccommodation] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (id) {
            const getAccommodation = async () => {
                try {
                    const data = await fetchAccommodationById(id);
                    setAccommodation(data);
                } catch (err) {
                    setError('Failed to load accommodation details.');
                } finally {
                    setLoading(false);
                }
            };

            getAccommodation();
        }
    }, [id]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <Layout>
            <h1>{accommodation.title}</h1>
            <p>{accommodation.description}</p>
            <BookingForm accommodationId={id} />
        </Layout>
    );
};

export default AccommodationDetail;