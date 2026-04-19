import { NextResponse } from 'next/server';
import { supabase, rowToPuzzle, puzzleToRow, PuzzleRow } from '@/src/db';
import { Puzzle } from '@/src/dataModels';

// GET /api/puzzles — list all published puzzles (metadata only, no graph)
export async function GET() {
  const { data, error } = await supabase
    .from('puzzles')
    .select('id, title, status, published_date')
    .eq('status', 'published')
    .order('published_date', { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const puzzles = (data as Pick<PuzzleRow, 'id' | 'title' | 'status' | 'published_date'>[]).map(
    (row) => ({
      id: row.id,
      title: row.title,
      status: row.status,
      publishedDate: row.published_date,
    }),
  );

  return NextResponse.json(puzzles);
}

// POST /api/puzzles — create a new puzzle
export async function POST(request: Request) {
  const body: Omit<Puzzle, 'id'> = await request.json();

  const row = puzzleToRow({ ...body, id: crypto.randomUUID() });

  const { data, error } = await supabase
    .from('puzzles')
    .insert(row)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json(rowToPuzzle(data as PuzzleRow), { status: 201 });
}
