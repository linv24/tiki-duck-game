import { NextResponse } from 'next/server';
import { supabase, rowToPuzzle, PuzzleRow } from '@/src/db';
import { isCorrectAnswer } from '@/src/validation';

type Params = { params: Promise<{ id: string }> };

interface AnswerSubmission {
  nodeId: string;
  answer: string;
}

interface ValidationRequest {
  answers: AnswerSubmission[];
}

// POST /api/puzzles/:id/validate — check player answers against stored text
export async function POST(request: Request, { params }: Params) {
  const { id } = await params;
  const { answers }: ValidationRequest = await request.json();

  const { data, error } = await supabase
    .from('puzzles')
    .select('*')
    .eq('id', id)
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 404 });

  const puzzle = rowToPuzzle(data as PuzzleRow);
  const nodeMap = new Map(puzzle.nodes.map((n) => [n.id, n]));

  const results = answers.map(({ nodeId, answer }) => {
    const node = nodeMap.get(nodeId);
    if (!node || node.visible) return { nodeId, correct: false };
    return { nodeId, correct: isCorrectAnswer(answer, node.text, node.aliases) };
  });

  return NextResponse.json({ results });
}
