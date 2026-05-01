// ============================================
// TEST 1: auth — FUNCIONES PURAS
// ============================================

import { describe, it, expect, beforeEach } from 'vitest'
import { auth } from '../services/api'


describe('auth', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  describe('guardarSesion', () => {
    it('guarda el token en localStorage', () => {

      auth.guardarSesion('mi-token-secreto', { nombre: 'Juan' })

      expect(localStorage.getItem('token')).toBe('mi-token-secreto')
    })

    it('guarda el usuario como JSON en localStorage', () => {
      const usuario = { nombre: 'María', tipo: 'estudiante' }

      auth.guardarSesion('abc123', usuario)

      
      expect(localStorage.getItem('usuario')).toBe(JSON.stringify(usuario))
    })
  })

  describe('obtenerUsuario', () => {
    it('devuelve el usuario guardado como objeto', () => {
      const usuario = { nombre: 'Carlos', email: 'carlos@test.com' }
      localStorage.setItem('usuario', JSON.stringify(usuario))

      const resultado = auth.obtenerUsuario()

      expect(resultado).toEqual(usuario)
    })

    it('devuelve null si no hay usuario guardado', () => {
      const resultado = auth.obtenerUsuario()

      expect(resultado).toBeNull()
    })
  })

  describe('estaAutenticado', () => {
    it('devuelve true cuando hay token guardado', () => {
      localStorage.setItem('token', 'cualquier-cosa')

      expect(auth.estaAutenticado()).toBe(true)
    })

    it('devuelve false cuando NO hay token', () => {
      expect(auth.estaAutenticado()).toBe(false)
    })
  })

  // ─── Grupo: cerrarSesion ────────────────────────────
  describe('cerrarSesion', () => {
    it('elimina el token de localStorage', () => {
      localStorage.setItem('token', 'abc')
      localStorage.setItem('usuario', '{"nombre":"X"}')

      auth.cerrarSesion()

      expect(localStorage.getItem('token')).toBeNull()
    })

    it('elimina el usuario de localStorage', () => {
      localStorage.setItem('token', 'abc')
      localStorage.setItem('usuario', '{"nombre":"X"}')

      auth.cerrarSesion()

      expect(localStorage.getItem('usuario')).toBeNull()
    })

    it('después de cerrar sesión, estaAutenticado devuelve false', () => {
      localStorage.setItem('token', 'activo')

      auth.cerrarSesion()

      expect(auth.estaAutenticado()).toBe(false)
    })
  })
})
