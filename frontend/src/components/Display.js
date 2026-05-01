import React from 'react';

function Display({ input, result, error }) {
  return (
    <div className="display">
      <div className="display-input" data-testid="display-input">{input || '0'}</div>
      <div className="display-result" data-testid="display-result">{result}</div>
      {error && <div className="display-error" data-testid="display-error">{error}</div>}
    </div>
  );
}

export default Display;
