import { NextResponse } from 'next/server';
import { supabase, rowToPuzzle, PuzzleRow } from '@/src/db';

type Params = { params: Promise<{ id: string }> };

// POST /api/puzzles/:id/publish — set status to published
export async function POST(_request: Request, { params }: Params) {
  const { id } = await params;

  const { data, error } = await supabase
    .from('puzzles')
    .update({ status: 'published' })
    .eq('id', id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json(rowToPuzzle(data as PuzzleRow));
}
