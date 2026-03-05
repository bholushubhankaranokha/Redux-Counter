import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset, incrementByAmount } from "./features/counter/counterSlice";
import { useState } from "react";

function App() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  const [amount, setAmount] = useState(0);

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Redux Counter</h1>
        
        <div style={styles.counterContainer}>
          <h2 style={styles.counter}>{count}</h2>
        </div>

        <div style={styles.buttonRow}>
          <button 
            style={{...styles.btn, ...styles.incrementBtn}} 
            onClick={() => dispatch(increment())}
          >
            + Increment
          </button>

          <button 
            style={{...styles.btn, ...styles.decrementBtn}} 
            onClick={() => dispatch(decrement())}
          >
            - Decrement
          </button>
        </div>

        <div style={styles.amountSection}>
          <input
            type="number"
            value={amount}
            placeholder="Enter amount"
            style={styles.input}
            onChange={(e) => setAmount(Number(e.target.value))}
          />

          <button
            style={styles.amountBtn}
            onClick={() => dispatch(incrementByAmount(amount))}
          >
            Add {amount || 0}
          </button>
        </div>

        <button style={styles.resetBtn} onClick={() => dispatch(reset())}>
          Reset Counter
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    margin: 0,
    padding: '20px',
  },
  card: {
    background: 'white',
    borderRadius: '20px',
    padding: '40px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
    maxWidth: '500px',
    width: '100%',
    textAlign: 'center',
  },
  title: {
    fontSize: '2.5rem',
    color: '#333',
    marginBottom: '20px',
    fontWeight: '600',
  },
  counterContainer: {
    background: '#f7f7f7',
    borderRadius: '15px',
    padding: '20px',
    marginBottom: '30px',
    border: '2px solid #e0e0e0',
  },
  counter: {
    fontSize: '4rem',
    color: '#667eea',
    margin: 0,
    fontWeight: '700',
  },
  buttonRow: {
    display: 'flex',
    gap: '15px',
    justifyContent: 'center',
    marginBottom: '25px',
  },
  btn: {
    flex: 1,
    padding: '15px 0',
    fontSize: '1.2rem',
    fontWeight: '600',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    color: 'white',
  },
  incrementBtn: {
    background: '#48bb78',
    ':hover': {
      background: '#38a169',
      transform: 'translateY(-2px)',
    },
  },
  decrementBtn: {
    background: '#f56565',
    ':hover': {
      background: '#e53e3e',
      transform: 'translateY(-2px)',
    },
  },
  amountSection: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
  },
  input: {
    flex: 1,
    padding: '12px 15px',
    fontSize: '1rem',
    border: '2px solid #e0e0e0',
    borderRadius: '10px',
    outline: 'none',
    transition: 'border-color 0.3s ease',
    ':focus': {
      borderColor: '#667eea',
    },
  },
  amountBtn: {
    padding: '12px 25px',
    background: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    whiteSpace: 'nowrap',
    ':hover': {
      background: '#5a67d8',
      transform: 'translateY(-2px)',
    },
  },
  resetBtn: {
    width: '100%',
    padding: '15px',
    background: '#a0aec0',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    fontSize: '1.2rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    ':hover': {
      background: '#718096',
      transform: 'translateY(-2px)',
    },
  },
};

export default App;