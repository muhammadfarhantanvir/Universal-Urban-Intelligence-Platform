import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MockedProvider } from '@apollo/client/testing'
import { SearchBar } from './search-bar'
import { SEARCH_BUILDINGS } from '@/lib/graphql/queries'

const mocks = [
  {
    request: { query: SEARCH_BUILDINGS, variables: { query: 'Ber', limit: 6 } },
    result: { data: { searchBuildings: [{ id: '1', address: 'Berliner Str. 1', height: 20, energyClass: 'B' }] } },
  },
]

describe('SearchBar', () => {
  it('renders input', () => {
    render(
      <MockedProvider mocks={mocks}>
        <SearchBar />
      </MockedProvider>
    )
    expect(screen.getByPlaceholderText(/search buildings/i)).toBeTruthy()
  })

  it('does not show dropdown for short queries', () => {
    render(
      <MockedProvider mocks={mocks}>
        <SearchBar />
      </MockedProvider>
    )
    const input = screen.getByPlaceholderText(/search buildings/i)
    fireEvent.change(input, { target: { value: 'Be' } })
    expect(screen.queryByText('Berliner Str. 1')).toBeNull()
  })
})
