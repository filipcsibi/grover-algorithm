import { motion } from 'framer-motion';
import { Gift, Sparkles, Package } from 'lucide-react';

interface TreasureBoxesProps {
  numBoxes: number;
  targetBox: number;
  revealed: boolean;
  currentBox?: number;
  foundBox?: number;
}

export function TreasureBoxes({ numBoxes, targetBox, revealed, currentBox, foundBox }: TreasureBoxesProps) {
  const boxes = Array.from({ length: numBoxes }, (_, i) => i);
  // Responsive columns: 2 on mobile, 4 on tablet, up to 8 on desktop
  const cols = Math.min(numBoxes, 8);
  const mobileCols = numBoxes >= 4 ? 2 : numBoxes;
  const tabletCols = numBoxes >= 4 ? 4 : numBoxes;

  return (
    <div
      className="grid gap-2 sm:gap-3 md:gap-4 mx-auto max-w-5xl px-2"
      style={{
        gridTemplateColumns: `repeat(${mobileCols}, minmax(0, 1fr))`,
        '--tablet-cols': tabletCols,
        '--desktop-cols': cols,
      } as React.CSSProperties & { '--tablet-cols': number; '--desktop-cols': number }}
    >
      {boxes.map((box) => {
        const isTarget = box === targetBox;
        const isCurrent = box === currentBox;
        const isFound = box === foundBox;
        const shouldReveal = revealed || isFound;

        return (
          <motion.div
            key={box}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: box * 0.05 }}
            className="relative aspect-square"
          >
            <motion.div
              animate={{
                scale: isCurrent ? [1, 1.1, 1] : 1,
                rotateY: shouldReveal && isTarget ? 180 : 0,
              }}
              transition={{
                scale: { duration: 0.5, repeat: isCurrent ? Infinity : 0 },
                rotateY: { duration: 0.6 },
              }}
              className={`w-full h-full rounded-xl flex items-center justify-center border-4 transition-all ${
                isFound && isTarget
                  ? 'bg-gradient-to-br from-yellow-400 to-orange-500 border-yellow-300 shadow-2xl shadow-yellow-500/50'
                  : isCurrent
                  ? 'bg-gradient-to-br from-blue-400 to-blue-600 border-blue-300 shadow-lg shadow-blue-500/50'
                  : shouldReveal && isTarget
                  ? 'bg-gradient-to-br from-green-400 to-emerald-600 border-green-300 shadow-lg shadow-green-500/50'
                  : shouldReveal
                  ? 'bg-gray-600 border-gray-500'
                  : 'bg-gradient-to-br from-purple-500 to-pink-600 border-purple-300'
              }`}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {shouldReveal && isTarget ? (
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex flex-col items-center"
                  style={{ transform: 'rotateY(180deg)' }}
                >
                  <Gift className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-white mb-1" />
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-yellow-200" />
                </motion.div>
              ) : (
                <Package className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-white" strokeWidth={2.5} />
              )}
            </motion.div>

            {isCurrent && (
              <motion.div
                className="absolute -top-8 left-1/2 transform -translate-x-1/2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  Checking...
                </div>
              </motion.div>
            )}
          </motion.div>
        );
      })}
      <style jsx>{`
        @media (min-width: 640px) {
          div {
            grid-template-columns: repeat(var(--tablet-cols), minmax(0, 1fr)) !important;
          }
        }
        @media (min-width: 768px) {
          div {
            grid-template-columns: repeat(var(--desktop-cols), minmax(0, 1fr)) !important;
          }
        }
      `}</style>
    </div>
  );
}
