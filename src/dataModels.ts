export type PuzzleStatus = 'draft' | 'published' | 'archived';

export interface Puzzle {
  id: string;
  title: string;
  status: PuzzleStatus;
  publishedDate: string | null;
  nodes: PuzzleNode[];
  edges: PuzzleEdge[];
}

export interface PuzzleNode {
  id: string;
  type: NodeType;
  text: string;
  aliases: string[];
  visible: boolean;
  x: number;
  y: number;
}

export interface PuzzleEdge {
  fromNodeId: string;
  toNodeId: string;
}

export enum NodeType {
  TikiReference = 'TikiReference',
  MovieTV       = 'MovieTV',
  Song          = 'Song',
  Band          = 'Band',
  Person        = 'Person',
}
