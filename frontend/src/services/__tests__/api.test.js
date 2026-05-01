import axios from 'axios';
import { calculate } from '../api';

jest.mock('axios');

describe('API Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('calculate calls axios with correct parameters', async () => {
    const mockResponse = { data: { result: 8 } };
    axios.get.mockResolvedValue(mockResponse);

    const result = await calculate(5, 3, 'add');

    expect(axios.get).toHaveBeenCalledWith('http://localhost:8080/api/calculate', {
      params: { a: 5, b: 3, operation: 'add' },
    });
    expect(result).toEqual({ result: 8 });
  });

  test('calculate propagates errors', async () => {
    const mockError = new Error('Network Error');
    axios.get.mockRejectedValue(mockError);

    await expect(calculate(5, 0, 'divide')).rejects.toThrow('Network Error');
  });
});
