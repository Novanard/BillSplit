import { useParams } from "react-router-dom";

function ChoresPage() {
    const {id} = useParams();
    return (
        <section>
            <h1>Chores</h1>
            <p>Chores of apartment number {id}</p>
        </section>
    );
}
export default ChoresPage;