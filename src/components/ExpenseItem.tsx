import type { Expense } from '../types/expense';

type ExpenseItemProps = {
  expense: Expense;
  onDelete: (id: number) => void;
  onEdit: (id: number, newAmount: number) => void;
};


function ExpenseItem({ expense, onDelete, onEdit }: ExpenseItemProps) {

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '12px',
      marginBottom: '8px',
      backgroundColor: '#f5f5f5',
      borderRadius: '8px'
    }}>
      <div>
        <strong>{expense.description}</strong>
        <p style={{ margin: '4px 0', color: '#666', fontSize: '14px' }}>
          {expense.date}
        </p>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span style={{ color: '#e74c3c', fontWeight: 'bold' }}>
          - ฿{expense.amount}
        </span>
        <button
          onClick={() => onDelete(expense.id)}
          style={{
            backgroundColor: '#e74c3c',
            color: 'white',
            border: 'none',
            padding: '6px 12px',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Delete
        </button>
        <button
          onClick={() => {
            const newam = prompt('Type new amount of Expense')
            if (!newam) return;
            
            const newAmount = Number(newam);
            onEdit(expense.id, newAmount);
          }} style={{
            padding: "6px 12px", 
            cursor: 'pointer',
            borderRadius: '4px',
            border: '1px solid'
          }}
        >
          Edit
        </button>
      </div>
    </div>
  );
}
  
export default ExpenseItem;