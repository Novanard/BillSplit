import { Link, useParams } from "react-router-dom";

function ExpenseDetailsPage() {
    const { expenseId } = useParams();

    return (
        <section>
            <h1>Expense details</h1>
            <p>Expense number {expenseId}</p>
            <Link to={`/expenses/${expenseId}/edit`}>Edit</Link>
        </section>
    );
}

export default ExpenseDetailsPage;