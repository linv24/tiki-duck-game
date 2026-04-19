import { NextResponse } from 'next/server';
import { supabase, rowToPuzzle, puzzleToRow, PuzzleRow } from '@/src/db';
import { Puzzle } from '@/src/dataModels';

type Params = { params: Promise<{ id: string }> };

// GET /api/puzzles/:id — fetch a single puzzle
// Blank node text is stripped so players can't read answers from the network response.
export async function GET(_request: Request, { params }: Params) {
  const { id } = await params;

  const { data, error } = await supabase
    .from('puzzles')
    .select('*')
    .eq('id', id)
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 404 });

  const puzzle = rowToPuzzle(data as PuzzleRow);

  const sanitized: Puzzle = {
    ...puzzle,
    nodes: puzzle.nodes.map((node) =>
      node.visible ? node : { ...node, text: '', aliases: [] },
    ),
  };

  return NextResponse.json(sanitized);
}

// PUT /api/puzzles/:id — replace an existing puzzle
export async function PUT(request: Request, { params }: Params) {
  const { id } = await params;
  const body: Puzzle = await request.json();

  const row = puzzleToRow({ ...body, id });

  const { data, error } = await supabase
    .from('puzzles')
    .update(row)
    .eq('id', id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json(rowToPuzzle(data as PuzzleRow));
}
