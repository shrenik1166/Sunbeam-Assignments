import { useState } from 'react';
import { toast } from 'react-toastify';

export default function CounterV1() {
  const [message, setMessage] = useState('');
  const alertMessage = message.trim();

  function handleIncrClick() {
    toast.success(alertMessage || 'Incr Button Clicked!');
  }

  function handleDecrClick() {
    toast.error(alertMessage || 'Decr Button Clicked!', {
      autoClose: 2000,
      position: 'top-center',
      theme: 'colored',
    });
  }

  function handleResetClick() {
    setMessage('');
    toast(alertMessage || 'Reset Button Clicked!');
  }

  return (
    <section className="counter-section">
      <h2>Counter V1</h2>
      <p>No Counting. Only Alerts</p>
      <label className="visually-hidden" htmlFor="alert-message">
        Optional alert message
      </label>
      <input
        id="alert-message"
        type="text"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder="Optional alert message"
      />
      <div className="counter-buttons">
        <button onClick={handleIncrClick} className="button button-primary" type="button">
          Increment
        </button>
        <button onClick={handleDecrClick} className="button button-danger" type="button">
          Decrement
        </button>
        <button onClick={handleResetClick} className="button button-success" type="button">
          Reset
        </button>
      </div>
    </section>
  );
}
