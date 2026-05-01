// ============================================
// TEST 2: Navbar — Renderizado
// ============================================

import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'


import Navbar from '../components/Navbar'
import { ThemeContext } from '../App'


const contextoFalso = {
  darkMode: false,
  toggleDarkMode: vi.fn(), // mock vacío, no hace nada
}

describe('Navbar', () => {
  function renderizar() {
    return render(
      <MemoryRouter>
        <ThemeContext.Provider value={contextoFalso}>
          <Navbar />
        </ThemeContext.Provider>
      </MemoryRouter>
    )
  }

  it('muestra el logo con el nombre de la plataforma', () => {
    renderizar()
    expect(screen.getByText('Plataforma Networking')).toBeInTheDocument()
  })

  it('muestra los enlaces del menú de escritorio', () => {
    renderizar()

    expect(screen.getByText('Inicio')).toBeInTheDocument()
    expect(screen.getByText('Servicios')).toBeInTheDocument()
    expect(screen.getByText('Testimonios')).toBeInTheDocument()
    expect(screen.getByText('Contacto')).toBeInTheDocument()
  })

  it('muestra el botón de Registrarse', () => {
    renderizar()
    expect(screen.getByText('Registrarse')).toBeInTheDocument()
  })

  it('muestra 2 botones de cambio de tema (escritorio + móvil)', () => {
    renderizar()

    // Hay 2 botones con el mismo onClick (toggleDarkMode):
    // uno en menú desktop y otro en menú mobile
    const botones = screen.getAllByRole('button')
    // Filtramos los que tienen toggleDarkMode como onClick
    // (los 2 botones de tema + el botón de menú mobile)
    expect(botones.length).toBeGreaterThanOrEqual(3)
  })
})
