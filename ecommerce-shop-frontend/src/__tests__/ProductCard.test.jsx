import { render, screen } from '@testing-library/react'
import Home from '../pages/Home'

test('renders home without crashing', ()=>{
  render(<Home />)
  expect(screen).toBeTruthy()
})
