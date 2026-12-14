import { Link, useParams } from "react-router-dom";

function ExpensesPage() {
    const { id } = useParams();

    return (
        <section>
            <h1>Expenses</h1>
            <p className="muted">Expenses of apartment number {id}</p>
            <Link className="button" to={`/apartments/${id}/expenses/new`}>
                + New expense
            </Link>
        </section>
    );
}

export default ExpensesPage;