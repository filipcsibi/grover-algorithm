import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface ProbabilityChartProps {
  data: {
    iteration: number;
    probabilities: {
      state_int: number;
      state_binary: string;
      probability: number;
    }[];
  };
  targetBox: number;
}

export function ProbabilityChart({ data, targetBox }: ProbabilityChartProps) {
  const chartData = data.probabilities.map((p) => ({
    box: p.state_int,
    probability: (p.probability * 100).toFixed(1),
    probabilityRaw: p.probability,
    isTarget: p.state_int === targetBox,
  }));

  const maxProb = Math.max(...data.probabilities.map((p) => p.probability));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-purple-900/30 rounded-xl p-6"
    >
      <h3 className="text-xl font-bold mb-4 text-center">
        Probability Distribution - Iteration {data.iteration}
      </h3>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
          <XAxis
            dataKey="box"
            stroke="#ffffff80"
            tick={{ fill: '#ffffff80' }}
            label={{ value: 'Box Number', position: 'insideBottom', offset: -5, fill: '#ffffff80' }}
          />
          <YAxis
            stroke="#ffffff80"
            tick={{ fill: '#ffffff80' }}
            label={{ value: 'Probability (%)', angle: -90, position: 'insideLeft', fill: '#ffffff80' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1e1b4b',
              border: '1px solid #8b5cf6',
              borderRadius: '8px',
              color: '#fff',
            }}
            formatter={(value: any) => [`${value}%`, 'Probability']}
            labelFormatter={(label) => `Box ${label}`}
          />
          <Bar dataKey="probability" radius={[8, 8, 0, 0]}>
            {chartData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={
                  entry.isTarget
                    ? '#fbbf24' // Yellow for target
                    : entry.probabilityRaw === maxProb
                    ? '#10b981' // Green for highest probability
                    : '#8b5cf6' // Purple for others
                }
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div className="mt-4 flex justify-center gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-yellow-400 rounded"></div>
          <span>Actual Target (Box {targetBox})</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-500 rounded"></div>
          <span>Highest Probability</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-purple-500 rounded"></div>
          <span>Others</span>
        </div>
      </div>

      <div className="mt-4 bg-purple-950/50 rounded-lg p-4">
        <p className="text-center text-purple-200">
          The algorithm amplifies the probability of the target box with each iteration.
          <br />
          Watch as box <span className="font-bold text-yellow-300">#{targetBox}</span> probability increases!
        </p>
      </div>
    </motion.div>
  );
}
