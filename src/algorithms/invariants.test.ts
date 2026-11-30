import { describe, it, expect } from 'vitest'
import { guillotineCut } from './guillotine'
import { maxrectsCut } from './maxrects'
import type { Board, Piece, PieceEdges, PlacedPiece } from '../types'

const noEdges: PieceEdges = { top: false, right: false, bottom: false, left: false }

function checkInvariants(placedPieces: PlacedPiece[], boardWidth: number, boardHeight: number, trim: number, kerfX: number, kerfY: number) {
  // 1. Check board boundaries (including trim)
  for (const p of placedPieces) {
    expect(p.x).toBeGreaterThanOrEqual(trim)
    expect(p.y).toBeGreaterThanOrEqual(trim)
    expect(p.x + p.width).toBeLessThanOrEqual(boardWidth - trim)
    expect(p.y + p.height).toBeLessThanOrEqual(boardHeight - trim)
  }

  // 2. Check no overlapping between placed pieces (accounting for kerf)
  for (let i = 0; i < placedPieces.length; i++) {
    for (let j = i + 1; j < placedPieces.length; j++) {
      const a = placedPieces[i]
      const b = placedPieces[j]

      // Effective occupied bounding box with kerf
      const ax2 = a.x + a.width + kerfX
      const ay2 = a.y + a.height + kerfY
      const bx2 = b.x + b.width + kerfX
      const by2 = b.y + b.height + kerfY

      const overlapX = a.x < bx2 && ax2 > b.x
      const overlapY = a.y < by2 && ay2 > b.y

      expect(overlapX && overlapY).toBe(false)
    }
  }
}

describe('Cut Invariants Tests', () => {
  it('Guillotine satisfies layout invariants (no overlap, within bounds, kerf respected)', () => {
    const board: Board = {
      id: 'b1',
      width: 2440,
      height: 1220,
      material: 'MDF',
      quantity: 1,
      grain: 'none',
      trim: 10,
      enabled: true,
    }
    const pieces: Piece[] = [
      { id: 'p1', width: 600, height: 400, label: 'A', quantity: 3, canRotate: true, edges: noEdges, grain: false, enabled: true },
      { id: 'p2', width: 500, height: 300, label: 'B', quantity: 4, canRotate: true, edges: noEdges, grain: false, enabled: true },
      { id: 'p3', width: 800, height: 200, label: 'C', quantity: 2, canRotate: true, edges: noEdges, grain: false, enabled: true },
    ]

    const solution = guillotineCut([board], pieces, { kerfX: 3, kerfY: 3, pieceOrder: 'area' })
    expect(solution.results.length).toBeGreaterThan(0)

    for (const res of solution.results) {
      checkInvariants(res.placedPieces, res.boardWidth, res.boardHeight, res.trim, 3, 3)
    }
  })

  it('MaxRects satisfies layout invariants (no overlap, within bounds)', () => {
    const board: Board = {
      id: 'b1',
      width: 2000,
      height: 1000,
      material: 'MDF',
      quantity: 1,
      grain: 'none',
      trim: 5,
      enabled: true,
    }
    const pieces: Piece[] = [
      { id: 'p1', width: 400, height: 400, label: 'X', quantity: 5, canRotate: true, edges: noEdges, grain: false, enabled: true },
      { id: 'p2', width: 300, height: 200, label: 'Y', quantity: 6, canRotate: true, edges: noEdges, grain: false, enabled: true },
    ]

    const solution = maxrectsCut([board], pieces, { kerfX: 2, kerfY: 2, pieceOrder: 'area' })
    expect(solution.results.length).toBeGreaterThan(0)

    for (const res of solution.results) {
      checkInvariants(res.placedPieces, res.boardWidth, res.boardHeight, res.trim, 2, 2)
    }
  })
})
