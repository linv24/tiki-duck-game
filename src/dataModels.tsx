export interface Puzzle {
    id: string;
    title: string;
    date: string;
    nodes: Node[];
    edges: Edge[];
}

export interface Node {
    id: string;
    type: any;
    text: string;
    visible: boolean;
    x: number;
    y: number;
}

export interface Edge {
    fromNodeId: string;
    toNodeId: string;
}

export enum NodeType {
    TikiReference = 'TikiReference',
    MovieTV = 'MovieTV',
    Song = 'Song',
    Person = 'Person',
}

export type NodeShape = 'circle' | 'triangle' | 'rectangle' | 'oval';

export const NODE_SHAPE_MAP: Record<NodeType, NodeShape> = {
    [NodeType.TikiReference]: 'oval',
    [NodeType.MovieTV]: 'circle',
    [NodeType.Song]: 'triangle',
    [NodeType.Person]: 'rectangle',
}
