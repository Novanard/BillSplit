import { useParams } from "react-router-dom";

function ApartmentAdminPage() {
    const { id } = useParams();
    return (
        <section>
            <h1>Apartment Admin</h1>
            <p>Apartment number {id} admin page will be here.</p>
        </section>
    );
}
export default ApartmentAdminPage;