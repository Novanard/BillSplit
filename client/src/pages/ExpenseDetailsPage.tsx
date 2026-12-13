import { useParams } from "react-router-dom";

function ExpenseDetailsPage() {
    const { expenseId } = useParams();

    return (
        <section>
            <h1>Expense details</h1>
            <p>Expense number {expenseId}</p>
        </section>
    );
}

export default ExpenseDetailsPage;