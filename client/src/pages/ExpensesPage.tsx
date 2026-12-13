import { Link, useParams } from "react-router-dom";

function ExpensesPage() {
    const { id } = useParams();

    return (
        <section>
            <h1>Expenses</h1>
            <p>Expenses of apartment number {id}</p>
            <Link to={`/apartments/${id}/expenses/new`}>+ New expense</Link>
        </section>
    );
}

export default ExpensesPage;