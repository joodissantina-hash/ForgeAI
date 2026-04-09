import React from 'react';
import { Sparkles, ArrowRight, Zap } from 'lucide-react';

interface RequirementFormProps {
  onSubmit: (input: string) => void;
  isLoading: boolean;
}

export const RequirementForm: React.FC<RequirementFormProps> = ({ onSubmit, isLoading }) => {
  const [input, setInput] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSubmit(input);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto space-y-6">
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-blue-600 rounded-2xl blur opacity-25 group-focus-within:opacity-50 transition duration-1000 group-focus-within:duration-200"></div>
        <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl p-1 shadow-2xl">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe your application (e.g., 'A fitness tracker with workout logging and goal setting')..."
            className="w-full h-40 bg-transparent text-zinc-100 p-6 focus:outline-none resize-none text-lg placeholder:text-zinc-600"
            disabled={isLoading}
          />
          <div className="flex items-center justify-between px-6 py-4 border-t border-zinc-800 bg-zinc-900/50 rounded-b-2xl">
            <div className="flex gap-4 text-xs text-zinc-500">
              <span className="flex items-center gap-1"><Zap size={12} /> Multi-Agent Workflow</span>
              <span className="flex items-center gap-1"><Sparkles size={12} /> Full-Stack Generation</span>
            </div>
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 disabled:bg-zinc-800 disabled:text-zinc-600 text-black font-semibold px-6 py-2.5 rounded-xl transition-all active:scale-95"
            >
              {isLoading ? (
                <>
                  <span className="animate-pulse">Forging...</span>
                </>
              ) : (
                <>
                  <span>Generate App</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          "A fitness tracker application that allows users to log workouts, track progress, and set fitness goals.",
          "E-commerce dashboard with inventory management",
          "Social media app for photographers",
          "Real-time task manager with team collaboration"
        ].map((example, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setInput(example)}
            className="text-left p-4 rounded-xl border border-zinc-800 bg-zinc-900/30 hover:bg-zinc-900 hover:border-zinc-700 transition-all text-sm text-zinc-400 hover:text-zinc-200"
          >
            {example}
          </button>
        ))}
      </div>
    </form>
  );
};
