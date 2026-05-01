import React, { useState } from 'react';
import Display from './Display';
import Button from './Button';
import { calculate } from '../services/api';

const operationMap = {
  '+': 'add',
  '-': 'subtract',
  '\u00d7': 'multiply',
  '\u00f7': 'divide',
};

function Calculator() {
  const [firstOperand, setFirstOperand] = useState('');
  const [secondOperand, setSecondOperand] = useState('');
  const [operation, setOperation] = useState(null);
  const [result, setResult] = useState('0');
  const [error, setError] = useState('');
  const [waitingForSecondOperand, setWaitingForSecondOperand] = useState(false);

  const getCurrentInput = () => {
    if (operation) {
      return `${firstOperand} ${operation} ${secondOperand}`;
    }
    return firstOperand || '0';
  };

  const handleNumber = (num) => {
    setError('');
    if (waitingForSecondOperand) {
      setSecondOperand((prev) => prev + num);
    } else {
      setFirstOperand((prev) => prev + num);
    }
  };

  const handleDecimal = () => {
    setError('');
    if (waitingForSecondOperand) {
      if (!secondOperand.includes('.')) {
        setSecondOperand((prev) => (prev === '' ? '0.' : prev + '.'));
      }
    } else {
      if (!firstOperand.includes('.')) {
        setFirstOperand((prev) => (prev === '' ? '0.' : prev + '.'));
      }
    }
  };

  const handleOperation = (op) => {
    setError('');
    if (firstOperand === '') return;
    setOperation(op);
    setWaitingForSecondOperand(true);
  };

  const handleClear = () => {
    setFirstOperand('');
    setSecondOperand('');
    setOperation(null);
    setResult('0');
    setError('');
    setWaitingForSecondOperand(false);
  };

  const handleEquals = async () => {
    if (!operation || firstOperand === '' || secondOperand === '') return;

    const a = parseFloat(firstOperand);
    const b = parseFloat(secondOperand);
    const operationName = operationMap[operation];

    try {
      const response = await calculate(a, b, operationName);
      setResult(String(response.result));
      setError('');
    } catch (err) {
      if (err.response && err.response.data && err.response.data.error) {
        setError(err.response.data.error);
      } else {
        setError('An error occurred');
      }
      setResult('Error');
    }
  };

  const handleButtonClick = (label) => {
    if (label >= '0' && label <= '9') {
      handleNumber(label);
    } else if (label === '.') {
      handleDecimal();
    } else if (label === 'C') {
      handleClear();
    } else if (label === '=') {
      handleEquals();
    } else {
      handleOperation(label);
    }
  };

  const buttons = [
    { label: 'C', className: 'btn-clear' },
    { label: '\u00f7', className: 'btn-operation' },
    { label: '\u00d7', className: 'btn-operation' },
    { label: '-', className: 'btn-operation' },
    { label: '7', className: 'btn-number' },
    { label: '8', className: 'btn-number' },
    { label: '9', className: 'btn-number' },
    { label: '+', className: 'btn-operation' },
    { label: '4', className: 'btn-number' },
    { label: '5', className: 'btn-number' },
    { label: '6', className: 'btn-number' },
    { label: '=', className: 'btn-equals' },
    { label: '1', className: 'btn-number' },
    { label: '2', className: 'btn-number' },
    { label: '3', className: 'btn-number' },
    { label: '.', className: 'btn-number' },
    { label: '0', className: 'btn-number' },
  ];

  return (
    <div className="calculator">
      <Display input={getCurrentInput()} result={result} error={error} />
      <div className="buttons">
        {buttons.map((btn) => (
          <Button
            key={btn.label}
            label={btn.label}
            className={btn.className}
            onClick={handleButtonClick}
          />
        ))}
      </div>
    </div>
  );
}

export default Calculator;
