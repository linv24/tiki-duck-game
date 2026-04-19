import { createClient } from '@supabase/supabase-js';
import { Puzzle, PuzzleNode, PuzzleEdge, PuzzleStatus } from './dataModels';

// ---------------------------------------------------------------------------
// Supabase client (server-side only — uses service role key)
// ---------------------------------------------------------------------------

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

// ---------------------------------------------------------------------------
// DB row types — mirror the Supabase `puzzles` table exactly
// ---------------------------------------------------------------------------

export interface PuzzleGraph {
  nodes: PuzzleNode[];
  edges: PuzzleEdge[];
}

export interface PuzzleRow {
  id: string;
  title: string;
  status: string;
  published_date: string | null;
  graph: PuzzleGraph;
  created_at: string;
  updated_at: string;
}

// ---------------------------------------------------------------------------
// Mapping functions
// ---------------------------------------------------------------------------

export function rowToPuzzle(row: PuzzleRow): Puzzle {
  return {
    id: row.id,
    title: row.title,
    status: row.status as PuzzleStatus,
    publishedDate: row.published_date,
    nodes: row.graph.nodes,
    edges: row.graph.edges,
  };
}

export function puzzleToRow(puzzle: Puzzle): Omit<PuzzleRow, 'created_at' | 'updated_at'> {
  return {
    id: puzzle.id,
    title: puzzle.title,
    status: puzzle.status,
    published_date: puzzle.publishedDate,
    graph: {
      nodes: puzzle.nodes,
      edges: puzzle.edges,
    },
  };
}
