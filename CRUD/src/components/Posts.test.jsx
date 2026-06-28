import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import React from 'react';
import { Posts } from './Posts';
import * as postapi from '../api/postapi';

vi.mock('../api/postapi', () => ({
  getPosts: vi.fn(),
}));

const mockCats = [
  { id: '1', name: 'Burmese', image: 'url1', description: 'Burmese desc', temperament: 'Social' },
  { id: '2', name: 'Abyssinian', image: 'url2', description: 'Abyssinian desc', temperament: 'Active' },
  { id: '3', name: 'Bengal', image: 'url3', description: 'Bengal desc', temperament: 'Lively' },
  { id: '4', name: 'Siamese', image: 'url4', description: 'Siamese desc', temperament: 'Vocal' },
  { id: '5', name: 'Maine Coon', image: 'url5', description: 'Maine Coon desc', temperament: 'Gentle' },
  { id: '6', name: 'Persian', image: 'url6', description: 'Persian desc', temperament: 'Quiet' },
  { id: '7', name: 'Ragdoll', image: 'url7', description: 'Ragdoll desc', temperament: 'Mild' }
];

describe('Posts Breed Search', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    let callCount = 0;
    postapi.getPosts.mockImplementation(() => {
      const cat = mockCats[callCount % mockCats.length];
      callCount++;
      return Promise.resolve({
        data: {
          data: cat
        }
      });
    });
  });

  it('renders all breed cards initially after API calls resolve', async () => {
    render(<Posts />);
    
    await waitFor(() => {
      expect(screen.getByText('Burmese desc')).toBeInTheDocument();
    });

    expect(screen.getByText('Abyssinian desc')).toBeInTheDocument();
    expect(screen.getByText('Bengal desc')).toBeInTheDocument();
    expect(screen.getByText('Siamese desc')).toBeInTheDocument();
    expect(screen.getByText('Maine Coon desc')).toBeInTheDocument();
    expect(screen.getByText('Persian desc')).toBeInTheDocument();
    expect(screen.getByText('Ragdoll desc')).toBeInTheDocument();

    const input = screen.getByPlaceholderText('Search breeds...');
    expect(input.value).toBe('');
  });

  it('performs case-insensitive search filtering', async () => {
    render(<Posts />);
    await waitFor(() => {
      expect(screen.getByText('Burmese desc')).toBeInTheDocument();
    });

    const input = screen.getByPlaceholderText('Search breeds...');
    
    // Search with lower case
    fireEvent.change(input, { target: { value: 'bur' } });
    expect(screen.getByText('Burmese desc')).toBeInTheDocument();
    expect(screen.queryByText('Abyssinian desc')).not.toBeInTheDocument();

    // Search with upper case
    fireEvent.change(input, { target: { value: 'BENG' } });
    expect(screen.getByText('Bengal desc')).toBeInTheDocument();
    expect(screen.queryByText('Burmese desc')).not.toBeInTheDocument();
  });

  it('ignores leading and trailing whitespace', async () => {
    render(<Posts />);
    await waitFor(() => {
      expect(screen.getByText('Burmese desc')).toBeInTheDocument();
    });

    const input = screen.getByPlaceholderText('Search breeds...');
    
    fireEvent.change(input, { target: { value: '   siamese   ' } });
    expect(screen.getByText('Siamese desc')).toBeInTheDocument();
    expect(screen.queryByText('Burmese desc')).not.toBeInTheDocument();
  });

  it('restores all cards when the search query is cleared or empty', async () => {
    render(<Posts />);
    await waitFor(() => {
      expect(screen.getByText('Burmese desc')).toBeInTheDocument();
    });

    const input = screen.getByPlaceholderText('Search breeds...');
    
    fireEvent.change(input, { target: { value: 'Bur' } });
    expect(screen.queryByText('Abyssinian desc')).not.toBeInTheDocument();

    const clearBtn = screen.getByRole('button', { name: 'Clear search' });
    fireEvent.click(clearBtn);

    expect(screen.getByText('Burmese desc')).toBeInTheDocument();
    expect(screen.getByText('Abyssinian desc')).toBeInTheDocument();
    expect(input.value).toBe('');
  });

  it('displays the empty state when no breeds match', async () => {
    render(<Posts />);
    await waitFor(() => {
      expect(screen.getByText('Burmese desc')).toBeInTheDocument();
    });

    const input = screen.getByPlaceholderText('Search breeds...');
    
    fireEvent.change(input, { target: { value: 'Sphynx' } });
    
    expect(screen.queryByText('Burmese desc')).not.toBeInTheDocument();
    expect(screen.getByText('No breeds found. Try a different search.')).toBeInTheDocument();
  });

  it('gracefully handles special characters and numbers without crashing', async () => {
    render(<Posts />);
    await waitFor(() => {
      expect(screen.getByText('Burmese desc')).toBeInTheDocument();
    });

    const input = screen.getByPlaceholderText('Search breeds...');
    
    expect(() => {
      fireEvent.change(input, { target: { value: '[a-z]*?\\d+' } });
    }).not.toThrow();

    expect(screen.getByText('No breeds found. Try a different search.')).toBeInTheDocument();
  });
});
