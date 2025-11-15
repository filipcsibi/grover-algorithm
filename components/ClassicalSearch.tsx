'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TreasureBoxes } from './TreasureBoxes';
import { RotateCcw, Play } from 'lucide-react';

interface ClassicalSearchProps {
  numBoxes: number;
  targetBox: number;
  onReset: () => void;
}

interface ClassicalResponse {
  metadata: {
    search_type: string;
    request_list_size_N: number;
    request_target_number: number;
    steps_taken_to_find: number;
    found: boolean;
  };
  search_log: Array<{
    step: number;
    checking_number: number;
    found: boolean;
  }>;
}

export function ClassicalSearch({ numBoxes, targetBox, onReset }: ClassicalSearchProps) {
  const [currentBox, setCurrentBox] = useState<number>(-1);
  const [foundBox, setFoundBox] = useState<number | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [checksCount, setChecksCount] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const startSearch = async () => {
    setIsSearching(true);
    setFoundBox(null);
    setChecksCount(0);
    setError(null);

    try {
      // Call the classical API through our proxy
      const response = await fetch('/api/classical', {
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

      const data: ClassicalResponse = await response.json();

      // Animate through the search process using the search_log
      for (let i = 0; i < data.search_log.length; i++) {
        const logEntry = data.search_log[i];
        setCurrentBox(logEntry.checking_number);
        setChecksCount(logEntry.step);
        await new Promise((resolve) => setTimeout(resolve, 800));
      }

      setFoundBox(data.metadata.request_target_number);
      setCurrentBox(-1);
      setIsSearching(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch data from API');
      setIsSearching(false);
      setCurrentBox(-1);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 mb-8"
      >
        <h2 className="text-3xl font-bold mb-4 text-center">Classical Search</h2>
        <p className="text-center text-purple-200 mb-6">
          Checking each box sequentially until the treasure is found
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

        <div className="flex justify-center gap-6 mb-8">
          <div className="bg-blue-900/50 px-6 py-3 rounded-lg">
            <div className="text-sm text-blue-200">Checks Made</div>
            <div className="text-3xl font-bold text-blue-300">{checksCount}</div>
          </div>
          <div className="bg-purple-900/50 px-6 py-3 rounded-lg">
            <div className="text-sm text-purple-200">Total Boxes</div>
            <div className="text-3xl font-bold text-purple-300">{numBoxes}</div>
          </div>
        </div>

        <TreasureBoxes
          numBoxes={numBoxes}
          targetBox={targetBox}
          revealed={false}
          currentBox={currentBox}
          foundBox={foundBox ?? undefined}
        />

        <div className="flex gap-4 mt-8 justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={startSearch}
            disabled={isSearching || foundBox !== null}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-lg ${
              isSearching || foundBox !== null
                ? 'bg-gray-600 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-500 to-blue-700 hover:shadow-lg'
            }`}
          >
            <Play size={20} />
            {isSearching ? 'Searching...' : foundBox !== null ? 'Found!' : 'Start Search'}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onReset}
            className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 px-6 py-3 rounded-xl font-bold text-lg"
          >
            <RotateCcw size={20} />
            Reset
          </motion.button>
        </div>

        {foundBox !== null && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 bg-green-900/50 border-2 border-green-400 rounded-xl p-6 text-center"
          >
            <h3 className="text-2xl font-bold text-green-300 mb-2">Treasure Found!</h3>
            <p className="text-green-200">
              Found in box #{foundBox} after <span className="font-bold">{checksCount}</span> checks
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
