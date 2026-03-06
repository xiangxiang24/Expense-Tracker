// import { useState, useEffect } from 'react';
import { useEffect, useState } from 'react';
import type { Expense } from './types/expense';
import ExpenseForm from './components/ExpenseForm';
import ExpenseItem from './components/ExpenseItem';
import Balance from './components/Balance';


function App() {
 const [expenses, setExpenses] = useState<Expense[]>(() => {
    const stored = localStorage.getItem("expenses");
    return stored ? JSON.parse(stored) : [];
  });


  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);




  const handleAddExpense = (newExpense: Omit<Expense, 'id'>) => {
    const expense: Expense = {
      ...newExpense,
      id: Date.now()
    };
    setExpenses([...expenses, expense]);
  };

  const handleDeleteExpense = (id: number) => {
    setExpenses(expenses.filter(expense => expense.id !== id));
  };

  const handleEdit = (id: number, newAmount: number) => {
  console.log("Editing:", id, newAmount);

  setExpenses(prev =>
    prev.map(exp =>
      exp.id === id
        ? { ...exp, amount: newAmount }
        : exp
    )
  );
};

  const totalSpent = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <div style={{
      maxWidth: '600px',
      margin: '0 auto',
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ textAlign: 'center' }}>💰 My Expense Tracker</h1>
      
      <Balance total={totalSpent} />
      
      <ExpenseForm onAdd={handleAddExpense} />
      
      <div>
        <h3>📋 Expense List</h3>
        {expenses.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#999' }}>
            No expenses yet. Add one above!
          </p>
        ) : (
          expenses.map(expense => (
            <ExpenseItem
              key={expense.id}
              expense={expense}
              onDelete={handleDeleteExpense}
              onEdit={handleEdit}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default App;