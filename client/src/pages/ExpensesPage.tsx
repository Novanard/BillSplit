import { useParams } from "react-router-dom";

function ExpensesPage() {
    const { id } = useParams();

    return (
        <section>
            <h1>Expenses</h1>
            <p>Expenses of apartment number {id}</p>
        </section>
    );
}

export default ExpensesPage;