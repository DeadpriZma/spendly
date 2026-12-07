import { getExpenses, getBudgets } from "@/lib/expenses";
import { CATEGORIES } from "@/lib/categories";
import { formatMoney, sum, getMonths, formatMonth } from "@/lib/helpers";

import Filters from "@/components/Filters";

import DeleteButton from "@/components/DeleteButton";
import Link from "next/link";

import BudgetBar from "@/components/BudgetBar";

export default async function HomePage({ searchParams }) {
  const expenses = await getExpenses();
  const filters = await searchParams;
  const budgets = await getBudgets();

  if (expenses.length === 0) {
    return (
      <main>
        <div className="page-header">
          <h1>Expenses</h1>
          <Link href="/expenses/new" className="button">
            + Add Expense
          </Link>
        </div>
        <p className="no-expenses">
          No expenses found. Start by adding a new expense.
        </p>
      </main>
    );
  }

  const months = getMonths(expenses);
  const month = filters.month ?? months[0];
  const category = filters.category ?? "all";

  const monthExpenses = expenses.filter((expense) =>
    expense.date.startsWith(month),
  );
  const shownExpenses =
    category === "all"
      ? monthExpenses
      : monthExpenses.filter((expense) => expense.category === category);

  return (
    <main>
      <div className="page-header">
        <h1>Expenses</h1>
        <Link href="/expenses/new" className="button">
          + Add Expense
        </Link>
      </div>

      <Filters months={months} month={month} category={category} />

      <section className="card">
        <h2>{formatMonth(month)} Budgets</h2>
        {CATEGORIES.map((name) => (
          <BudgetBar
            key={name}
            category={name}
            spent={sum(
              monthExpenses.filter((expense) => expense.category === name),
            )}
            budget={budgets[name]}
          />
        ))}
      </section>

      <section className="card">
        <div className="list-header">
          <h2>{category === "all" ? "All" : category} Expenses</h2>
          <p className="total">{formatMoney(sum(shownExpenses))}</p>
        </div>

        {shownExpenses.length === 0 && (
          <p className="muted">No expenses found for this filter.</p>
        )}

        <ul className="expense-list">
          {shownExpenses.map((expense) => (
            <li key={expense.id} className="expense">
              <div>
                <p className="expense-title">{expense.title}</p>
                <p className="muted">
                  {expense.category} · {expense.date}
                </p>
              </div>
              <p className="expense-amount">{formatMoney(expense.amount)}</p>
              <div className="expense-actions">
                <Link href={`/expenses/${expense.id}/edit`} className="">
                  Edit
                </Link>
                <DeleteButton id={expense.id} />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
