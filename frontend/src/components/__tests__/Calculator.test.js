import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Calculator from '../Calculator';
import * as api from '../../services/api';

jest.mock('../../services/api');

describe('Calculator', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders all number buttons (0-9)', () => {
    render(<Calculator />);
    for (let i = 0; i <= 9; i++) {
      expect(screen.getByRole('button', { name: String(i) })).toBeInTheDocument();
    }
  });

  test('renders all operation buttons (+, -, \u00d7, \u00f7)', () => {
    render(<Calculator />);
    expect(screen.getByText('+')).toBeInTheDocument();
    expect(screen.getByText('-')).toBeInTheDocument();
    expect(screen.getByText('\u00d7')).toBeInTheDocument();
    expect(screen.getByText('\u00f7')).toBeInTheDocument();
  });

  test('clicking number buttons updates display', () => {
    render(<Calculator />);
    fireEvent.click(screen.getByText('5'));
    fireEvent.click(screen.getByText('3'));
    expect(screen.getByTestId('display-input')).toHaveTextContent('53');
  });

  test('clicking clear button resets display', () => {
    render(<Calculator />);
    fireEvent.click(screen.getByText('5'));
    fireEvent.click(screen.getByText('C'));
    expect(screen.getByTestId('display-input')).toHaveTextContent('0');
    expect(screen.getByTestId('display-result')).toHaveTextContent('0');
  });

  test('clicking equals calls API and displays result', async () => {
    api.calculate.mockResolvedValue({ result: 8 });
    render(<Calculator />);

    fireEvent.click(screen.getByText('5'));
    fireEvent.click(screen.getByText('+'));
    fireEvent.click(screen.getByText('3'));
    fireEvent.click(screen.getByText('='));

    await waitFor(() => {
      expect(api.calculate).toHaveBeenCalledWith(5, 3, 'add');
      expect(screen.getByTestId('display-result')).toHaveTextContent('8');
    });
  });

  test('addition flow: 5 + 3 = 8', async () => {
    api.calculate.mockResolvedValue({ result: 8 });
    render(<Calculator />);

    fireEvent.click(screen.getByText('5'));
    fireEvent.click(screen.getByText('+'));
    fireEvent.click(screen.getByText('3'));
    fireEvent.click(screen.getByText('='));

    await waitFor(() => {
      expect(screen.getByTestId('display-result')).toHaveTextContent('8');
    });
  });

  test('subtraction flow: 9 - 4 = 5', async () => {
    api.calculate.mockResolvedValue({ result: 5 });
    render(<Calculator />);

    fireEvent.click(screen.getByText('9'));
    fireEvent.click(screen.getByText('-'));
    fireEvent.click(screen.getByText('4'));
    fireEvent.click(screen.getByText('='));

    await waitFor(() => {
      expect(api.calculate).toHaveBeenCalledWith(9, 4, 'subtract');
      expect(screen.getByTestId('display-result')).toHaveTextContent('5');
    });
  });

  test('multiplication flow: 6 \u00d7 7 = 42', async () => {
    api.calculate.mockResolvedValue({ result: 42 });
    render(<Calculator />);

    fireEvent.click(screen.getByText('6'));
    fireEvent.click(screen.getByText('\u00d7'));
    fireEvent.click(screen.getByText('7'));
    fireEvent.click(screen.getByText('='));

    await waitFor(() => {
      expect(api.calculate).toHaveBeenCalledWith(6, 7, 'multiply');
      expect(screen.getByTestId('display-result')).toHaveTextContent('42');
    });
  });

  test('division flow: 8 \u00f7 2 = 4', async () => {
    api.calculate.mockResolvedValue({ result: 4 });
    render(<Calculator />);

    fireEvent.click(screen.getByText('8'));
    fireEvent.click(screen.getByText('\u00f7'));
    fireEvent.click(screen.getByText('2'));
    fireEvent.click(screen.getByText('='));

    await waitFor(() => {
      expect(api.calculate).toHaveBeenCalledWith(8, 2, 'divide');
      expect(screen.getByTestId('display-result')).toHaveTextContent('4');
    });
  });

  test('division by zero shows error message', async () => {
    api.calculate.mockRejectedValue({
      response: { data: { error: 'Cannot divide by zero' } },
    });
    render(<Calculator />);

    fireEvent.click(screen.getByText('8'));
    fireEvent.click(screen.getByText('\u00f7'));
    fireEvent.click(screen.getByRole('button', { name: '0' }));
    fireEvent.click(screen.getByText('='));

    await waitFor(() => {
      expect(screen.getByTestId('display-error')).toHaveTextContent('Cannot divide by zero');
    });
  });

  test('decimal number input works correctly', () => {
    render(<Calculator />);
    fireEvent.click(screen.getByText('1'));
    fireEvent.click(screen.getByText('.'));
    fireEvent.click(screen.getByText('5'));
    expect(screen.getByTestId('display-input')).toHaveTextContent('1.5');
  });
});
