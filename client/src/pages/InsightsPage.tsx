import { useParams } from "react-router-dom";

function InsightsPage() {
    const { id } = useParams();
    return(
        <section>
            <h1>Insights</h1>
            <p>Insights of apartment number {id} will be in here</p>
        </section>
    );
}
export default InsightsPage;