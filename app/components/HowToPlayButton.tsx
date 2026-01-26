"use client";

import { useState } from "react";

export default function HowToPlayButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="px-3 py-1 border rounded text-black bg-white"
        onClick={() => setOpen(true)}
      >
        How to play
      </button>

      {open && (
        <div
          className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-white text-black rounded border max-w-2xl w-full max-h-[85vh] overflow-auto p-5"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex justify-between items-start mb-3 gap-4">
              <div>
                <h2 className="text-xl font-semibold">How to play</h2>
                <p className="text-sm text-gray-600">
                  Use the filled clues to complete the puzzle.
                </p>
              </div>
              <button
                className="px-2 py-1 border rounded"
                onClick={() => setOpen(false)}
              >
                Close
              </button>
            </div>

            {/* Content */}
            <div className="space-y-4 text-sm leading-relaxed">
              {/* Goal */}
              <div>
                <p className="font-medium">Goal</p>
                <p>
                  Use the <span className="font-medium">filled-in objects</span> as clues.
                  Fill in the remaining <span className="font-medium">blanks</span>, making
                  sure each connected box is{" "}
                  <span className="font-medium">directly related</span>.
                </p>
              </div>

              {/* Shapes */}
              <div>
                <p className="font-medium">What each shape means</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li><span className="font-medium">Oval</span> — the Tiki Reference</li>
                  <li><span className="font-medium">Circle</span> — Movies or TV</li>
                  <li><span className="font-medium">Triangle</span> — name of a song</li>
                  <li><span className="font-medium">Diamond</span> — name of a band or group</li>
                  <li><span className="font-medium">Square</span> — real name of the performer</li>
                </ul>
              </div>

              {/* Rules */}
              <div>
                <p className="font-medium">Rules</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>
                    Items in <span className="font-medium">quotes</span> are said in the
                    movie or TV show.
                  </li>
                  <li>
                    <span className="font-medium">
                      All connecting symbols must be directly related.
                    </span>
                  </li>
                  <li>
                    Where a box is located on the sheet does not matter — only the
                    connecting line is relevant.
                  </li>
                  <li>Size of the symbol or font does not matter.</li>
                </ul>
              </div>

              {/* Hint */}
              <div>
                <p className="font-medium">Hint</p>
                <p>
                  If two people are connected, they are related — siblings, spouse,
                  parent/child, etc. If you get stuck, feel free to use your favorite AI.
                </p>
              </div>

              {/* Sample */}
              <div>
                <p className="font-medium">Sample</p>
                <p>
                  You can start from the Tiki reference or any filled symbol. For this
                  sample, let’s start at{" "}
                  <span className="font-medium">Jamie Lee Curtis</span>. Her mom is{" "}
                  <span className="font-medium">Janet Leigh</span>.{" "}
                  <span className="font-medium">Angela Lansbury</span> is known for the song{" "}
                  <span className="font-medium">Beauty and the Beast</span>. Janet and Angela
                  were in the movie{" "}
                  <span className="font-medium">The Manchurian Candidate</span>. Angela was
                  in the movie <span className="font-medium">Blue Hawaii</span>.
                </p>

                {/* Placeholder image */}
                <div className="mt-3 border rounded p-4">
                  <div className="text-xs text-gray-600 mb-2">
                    Sample (placeholder image)
                  </div>
                  <div className="w-full aspect-[16/9] border rounded flex items-center justify-center text-gray-500">
                    Add sample image here later
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
