'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { TreasureBoxes } from '@/components/TreasureBoxes';
import { ClassicalSearch } from '@/components/ClassicalSearch';
import { GroverSearch } from '@/components/GroverSearch';
import { Sparkles } from 'lucide-react';

export default function Home() {
  const [numBoxes, setNumBoxes] = useState(8);
  const [gameStarted, setGameStarted] = useState(false);
  const [searchMode, setSearchMode] = useState<'classical' | 'grover' | null>(null);
  const [targetBox, setTargetBox] = useState<number | null>(null);

  const handleStart = () => {
    const target = Math.floor(Math.random() * numBoxes);
    setTargetBox(target);
    setGameStarted(true);
  };

  const handleReset = () => {
    setGameStarted(false);
    setSearchMode(null);
    setTargetBox(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-pink-900 text-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8 sm:mb-12"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 flex items-center justify-center gap-2 sm:gap-3 px-4">
            <Sparkles className="text-yellow-300" size={28} />
            <span>Grover's Algorithm Visualizer</span>
            <Sparkles className="text-yellow-300" size={28} />
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-purple-200 px-4">
            Discover the power of quantum search algorithms
          </p>
        </motion.div>

        {!gameStarted ? (
          /* Setup Screen */
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto bg-white/10 backdrop-blur-lg rounded-2xl p-4 sm:p-6 md:p-8 border border-white/20"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-center px-2">Choose Number of Treasure Boxes</h2>

            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg">Number of boxes:</span>
                <span className="text-3xl font-bold text-yellow-300">{numBoxes}</span>
              </div>

              <input
                type="range"
                min="2"
                max="16"
                step="2"
                value={numBoxes}
                onChange={(e) => setNumBoxes(parseInt(e.target.value))}
                className="w-full h-3 bg-purple-700/50 rounded-lg appearance-none cursor-pointer slider"
              />

              <div className="flex justify-between text-sm text-purple-300 mt-2">
                <span>2</span>
                <span>4</span>
                <span>6</span>
                <span>8</span>
                <span>10</span>
                <span>12</span>
                <span>14</span>
                <span>16</span>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleStart}
              className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold text-xl py-4 rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              Start the Hunt!
            </motion.button>
          </motion.div>
        ) : (
          /* Game Screen */
          <div className="space-y-8">
            {!searchMode && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="max-w-4xl mx-auto"
              >
                <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-center px-4">
                  One of these {numBoxes} boxes contains the treasure!
                </h2>

                <TreasureBoxes numBoxes={numBoxes} targetBox={targetBox!} revealed={false} />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-8 sm:mt-12">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSearchMode('classical')}
                    className="bg-gradient-to-r from-blue-500 to-blue-700 p-4 sm:p-6 rounded-xl shadow-lg hover:shadow-xl transition-all"
                  >
                    <h3 className="text-xl sm:text-2xl font-bold mb-1 sm:mb-2">Classical Search</h3>
                    <p className="text-sm sm:text-base text-blue-100">Check boxes one by one</p>
                    <p className="text-xs sm:text-sm text-blue-200 mt-1 sm:mt-2">Average: {numBoxes / 2} checks</p>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSearchMode('grover')}
                    className="bg-gradient-to-r from-purple-500 to-pink-600 p-4 sm:p-6 rounded-xl shadow-lg hover:shadow-xl transition-all"
                  >
                    <h3 className="text-xl sm:text-2xl font-bold mb-1 sm:mb-2">Grover's Algorithm</h3>
                    <p className="text-sm sm:text-base text-purple-100">Quantum superposition search</p>
                    <p className="text-xs sm:text-sm text-purple-200 mt-1 sm:mt-2">
                      Iterations: {Math.round(Math.PI / 4 * Math.sqrt(numBoxes))}
                    </p>
                  </motion.button>
                </div>
              </motion.div>
            )}

            {searchMode === 'classical' && (
              <ClassicalSearch
                numBoxes={numBoxes}
                targetBox={targetBox!}
                onReset={handleReset}
              />
            )}

            {searchMode === 'grover' && (
              <GroverSearch
                numBoxes={numBoxes}
                targetBox={targetBox!}
                onReset={handleReset}
              />
            )}
          </div>
        )}
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 24px;
          height: 24px;
          background: linear-gradient(to right, #fbbf24, #f97316);
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 0 10px rgba(251, 191, 36, 0.5);
        }

        .slider::-moz-range-thumb {
          width: 24px;
          height: 24px;
          background: linear-gradient(to right, #fbbf24, #f97316);
          border-radius: 50%;
          cursor: pointer;
          border: none;
          box-shadow: 0 0 10px rgba(251, 191, 36, 0.5);
        }
      `}</style>
    </div>
  );
}
