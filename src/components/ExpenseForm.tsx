import { useState } from 'react';
import type { Expense } from '../types/expense';

type ExpenseFormProps = {
  onAdd: (expense: Omit<Expense, 'id'>) => void;
};

function ExpenseForm({ onAdd }: ExpenseFormProps) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();  // Prevent page reload
    
    // Validation
    if (!description.trim() || !amount) {
      alert('Please fill in all fields');
      return;
    }
    
    // Create expense object and call onAdd
    onAdd({
      description: description.trim(),
      amount: Number(amount),
      date: new Date().toLocaleDateString('th-TH')
    });
    
    // Clear form
    setDescription('');
    setAmount('');
  };

  return (
    <form style={{
      backgroundColor: '#fff',
      padding: '20px',
      borderRadius: '8px',
      marginBottom: '20px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }} onSubmit={handleSubmit}>
      <h3 style={{ marginTop: 0 }}>Add New Expense</h3>
      
      <div style={{ display: 'flex', gap: '10px' }}>
        <input
          type="text"
          placeholder="Description (e.g., Lunch)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{
            flex: 2,
            padding: '10px',
            borderRadius: '4px',
            border: '1px solid #ddd'
          }}
        />
        
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{
            flex: 1,
            padding: '10px',
            borderRadius: '4px',
            border: '1px solid #ddd'
          }}
        />
        <select name="cate" id="cate" 
          style={{
            borderRadius: '4px',
            padding: '10px',
            border: '1px solid #ddd'
          }}
        >
          <option value="">Select categories</option>
          <option value="food">Food</option>
          <option value="transport">Transport</option>
          <option value="en">Entertainment</option>
        </select>
        
        <button
          type="submit"
          style={{
            backgroundColor: '#27ae60',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Add
        </button>
      </div>
    </form>
  );
}

export default ExpenseForm;