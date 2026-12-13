import { useParams } from "react-router-dom";

function BalancesPage(){
    const { id } = useParams();
    return(
        <section>
            <h1>Balances</h1>
            <p>The balances of apartment {id} will be here.</p>
        </section>
    );
}
export default BalancesPage;