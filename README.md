# 6 Degrees of Tiki

A web-based puzzle game built with Next.js. Puzzle creators build connection graphs; players fill in the blanks.

## How the game works

Each puzzle is a graph of connected nodes. Some nodes are filled in as clues — others are left blank for the player to complete. Every connected pair of nodes must be **directly related**.

### Node shapes and what they mean

| Shape | Meaning |
|-------|---------|
| Oval | The **Tiki Reference** (central anchor of the puzzle) |
| Circle | A **Movie or TV show** |
| Triangle | A **Song** title |
| Diamond | A **Band or group** name |
| Square | The **real name of a performer** |

Items shown in **quotes** are lines spoken in a movie or TV show.

### Rules

- Start from any filled-in node (or the Tiki Reference) and work outward.
- Each blank must be filled with something **directly related** to every node it connects to.
- Two connected people nodes means they are related (siblings, spouse, parent/child, etc.).
- Position and size of nodes on the board don't matter — only the connections do.

### Example

Starting from **Jamie Lee Curtis**: her mother is **Janet Leigh**. Angela Lansbury sang **Beauty and the Beast**. Janet Leigh and Angela Lansbury both appeared in **The Manchurian Candidate**. Angela Lansbury also appeared in **Blue Hawaii** (the Tiki Reference).

## Project structure

```
app/
  page.tsx                          # Player puzzle browser
  admin/page.tsx                    # Puzzle creator editor
  components/
    PuzzleBoard.tsx                 # Drag-and-drop puzzle editor (React Flow)
    HowToPlayButton.tsx             # In-game instructions modal
  api/puzzles/
    route.ts                        # GET list, POST create
    [id]/route.ts                   # GET single, PUT update
    [id]/publish/route.ts           # POST publish
    [id]/validate/route.ts          # POST validate answers
src/
  dataModels.ts                     # Domain types (Puzzle, Node, Edge, NodeType)
  db.ts                             # Supabase client, DB row types, mapping functions
  validation.ts                     # Normalized answer matching
supabase/
  migrations/001_create_puzzles.sql # Database schema
data/
  sample_puzzles/                   # Reference puzzle images used during development
```

## Running locally

**1. Install dependencies**
```bash
npm install
```

**2. Set up environment variables**

Copy the example env file and fill in your Supabase credentials:
```bash
cp .env.local.example .env.local
```

Open `.env.local` and set the two values — both are found in your Supabase dashboard under **Project Settings → API**:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

**3. Start the dev server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to play, or [http://localhost:3000/admin](http://localhost:3000/admin) to create puzzles.

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router)
- [React](https://react.dev) 19
- [React Flow](https://reactflow.dev) — node graph editor
- [Tailwind CSS](https://tailwindcss.com) 4

## What's implemented

- Puzzle editor (`/admin`): drag-and-drop canvas, all five node types with correct shapes, resizable nodes, editable text, blank/filled toggle, node connections
- How-to-play modal with full rules on the player page
- Data models for `Puzzle`, `Node`, and `Edge`

## What's not yet implemented

- Player-facing puzzle board (filling in blanks, answer validation)
- Puzzle persistence / backend storage
- Puzzle loading on the home page
- Daily puzzle scheduling
