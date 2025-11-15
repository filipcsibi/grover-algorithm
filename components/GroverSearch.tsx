'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TreasureBoxes } from './TreasureBoxes';
import { ProbabilityChart } from './ProbabilityChart';
import { RotateCcw, Play, Zap } from 'lucide-react';

interface GroverSearchProps {
  numBoxes: number;
  targetBox: number;
  onReset: () => void;
}

interface IterationData {
  iteration: number;
  probabilities: {
    state_int: number;
    state_binary: string;
    probability: number;
  }[];
}

interface GroverResponse {
  metadata: {
    optimal_iterations_calculated: number;
    total_iterations_simulated: number;
  };
  evolution_by_iteration: IterationData[];
}

export function GroverSearch({ numBoxes, targetBox, onReset }: GroverSearchProps) {
  const [currentIteration, setCurrentIteration] = useState<number>(-1);
  const [groverData, setGroverData] = useState<GroverResponse | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [foundBox, setFoundBox] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const startSearch = async () => {
    setIsSearching(true);
    setError(null);
    setFoundBox(null);
    setCurrentIteration(-1);

    try {
      // Call the quantum API through our proxy
      const response = await fetch('/api/quantum', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          list_size_N: numBoxes,
          target_number: targetBox,
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data: GroverResponse = await response.json();
      setGroverData(data);

      // Animate through iterations
      for (let i = 0; i <= data.evolution_by_iteration.length - 1; i++) {
        setCurrentIteration(i);
        await new Promise((resolve) => setTimeout(resolve, 3000));
      }

      // Find the box with highest probability
      const lastIteration = data.evolution_by_iteration[data.evolution_by_iteration.length - 1];
      const maxProb = Math.max(...lastIteration.probabilities.map((p) => p.probability));
      const foundBox = lastIteration.probabilities.find((p) => p.probability === maxProb)?.state_int;

      if (foundBox !== undefined) {
        setFoundBox(foundBox);
      }

      setIsSearching(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch data from API');
      setIsSearching(false);
    }
  };

  const handleReset = () => {
    setGroverData(null);
    setCurrentIteration(-1);
    setFoundBox(null);
    setError(null);
    onReset();
  };

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 sm:p-6 md:p-8 border border-white/20 mb-8"
      >
        <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 text-center flex items-center justify-center gap-2 sm:gap-3">
          <Zap className="text-yellow-300" size={24} />
          <span>Grover's Algorithm</span>
          <Zap className="text-yellow-300" size={24} />
        </h2>
        <p className="text-center text-sm sm:text-base text-purple-200 mb-4 sm:mb-6 px-2">
          Using quantum superposition to search multiple boxes simultaneously
        </p>

        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-6 bg-red-900/50 border-2 border-red-400 rounded-xl p-4 text-center"
          >
            <p className="text-red-200">{error}</p>
          </motion.div>
        )}

        <div className="flex justify-center gap-3 sm:gap-6 mb-6 sm:mb-8">
          <div className="bg-purple-900/50 px-4 sm:px-6 py-2 sm:py-3 rounded-lg">
            <div className="text-xs sm:text-sm text-purple-200">Current Iteration</div>
            <div className="text-2xl sm:text-3xl font-bold text-purple-300">
              {currentIteration >= 0 ? currentIteration : '-'}
            </div>
          </div>
          <div className="bg-pink-900/50 px-4 sm:px-6 py-2 sm:py-3 rounded-lg">
            <div className="text-xs sm:text-sm text-pink-200">Total Iterations</div>
            <div className="text-2xl sm:text-3xl font-bold text-pink-300">
              {groverData?.metadata.optimal_iterations_calculated ?? Math.round((Math.PI / 4) * Math.sqrt(numBoxes))}
            </div>
          </div>
        </div>

        <TreasureBoxes
          numBoxes={numBoxes}
          targetBox={targetBox}
          revealed={false}
          foundBox={foundBox ?? undefined}
        />

        {groverData && currentIteration >= 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-8"
          >
            <ProbabilityChart
              data={groverData.evolution_by_iteration[currentIteration]}
              targetBox={targetBox}
            />
          </motion.div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6 sm:mt-8 justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={startSearch}
            disabled={isSearching || foundBox !== null}
            className={`flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-bold text-base sm:text-lg ${
              isSearching || foundBox !== null
                ? 'bg-gray-600 cursor-not-allowed'
                : 'bg-gradient-to-r from-purple-500 to-pink-600 hover:shadow-lg'
            }`}
          >
            <Play size={18} />
            <span className="hidden sm:inline">{isSearching ? 'Running Quantum Search...' : foundBox !== null ? 'Complete!' : 'Start Quantum Search'}</span>
            <span className="sm:hidden">{isSearching ? 'Searching...' : foundBox !== null ? 'Complete!' : 'Start Search'}</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleReset}
            className="flex items-center justify-center gap-2 bg-gray-700 hover:bg-gray-600 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-bold text-base sm:text-lg"
          >
            <RotateCcw size={18} />
            Reset
          </motion.button>
        </div>

        {foundBox !== null && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-6 sm:mt-8 bg-gradient-to-r from-purple-900/50 to-pink-900/50 border-2 border-purple-400 rounded-xl p-4 sm:p-6 text-center"
          >
            <h3 className="text-xl sm:text-2xl font-bold text-purple-300 mb-1 sm:mb-2">Quantum Search Complete!</h3>
            <p className="text-sm sm:text-base text-purple-200 px-2">
              Found treasure in box #{foundBox} using only{' '}
              <span className="font-bold text-yellow-300">
                {groverData?.metadata.optimal_iterations_calculated}
              </span>{' '}
              iterations!
            </p>
            <p className="text-xs sm:text-sm text-purple-300 mt-1 sm:mt-2 px-2">
              Classical search would take an average of {numBoxes / 2} checks
            </p>
            <div className="mt-3 sm:mt-4 inline-block bg-yellow-500/20 border border-yellow-400 rounded-lg px-3 sm:px-4 py-1.5 sm:py-2">
              <p className="text-sm sm:text-base text-yellow-200 font-bold">
                Speedup: ~{(numBoxes / 2 / (groverData?.metadata.optimal_iterations_calculated ?? 1)).toFixed(1)}x faster!
              </p>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
