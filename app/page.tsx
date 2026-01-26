import PuzzleBoard from "./components/PuzzleBoard";
import HowToPlayButton from "./components/HowToPlayButton";

export default function Page() {
  // "Today's puzzle" (play mode)
  return (
    <main className="p-6 flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-bold">6 Degrees of Tiki</h1>
        <HowToPlayButton />
      </div>
    </main>
  );
}