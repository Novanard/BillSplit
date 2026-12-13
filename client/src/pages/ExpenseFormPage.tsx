import { useParams } from "react-router-dom";

function ExpenseFormPage() {
    const { id, expenseId } = useParams();
    const isEdit = expenseId !== undefined;

    return (
        <section>
            <h1>{isEdit ? "Edit expense" : "New expense"}</h1>
            <p>
                {isEdit
                    ? `Editing expense number ${expenseId}`
                    : `New expense for apartment number ${id}`}
            </p>
        </section>
    );
}

export default ExpenseFormPage;