import { Puzzle } from './dataModels'

function exportPuzzle(): Puzzle {
    const puzzle: Puzzle = {
        id: 'test',
        title: 'test',
        date: 'test',
        nodes: [],
        edges: [],
    }

    return puzzle;
}