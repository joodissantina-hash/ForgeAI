import React from 'react';
import { Terminal, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';

interface GenerationLogsProps {
  logs: string[];
  status: string;
}

export const GenerationLogs: React.FC<GenerationLogsProps> = ({ logs, status }) => {
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const getStatusIcon = () => {
    switch (status) {
      case 'idle': return <Terminal size={16} />;
      case 'completed': return <CheckCircle2 size={16} className="text-emerald-500" />;
      case 'error': return <AlertCircle size={16} className="text-red-500" />;
      default: return <Loader2 size={16} className="animate-spin text-emerald-500" />;
    }
  };

  return (
    <div className="flex flex-col h-full bg-black border border-zinc-800 rounded-lg overflow-hidden font-mono text-xs">
      <div className="flex items-center gap-2 px-3 py-2 bg-zinc-900 border-b border-zinc-800 text-zinc-400">
        {getStatusIcon()}
        <span className="uppercase tracking-wider">Agent Activity Log</span>
      </div>
      <div ref={scrollRef} className="flex-1 overflow-auto p-3 space-y-1 custom-scrollbar">
        {logs.map((log, i) => (
          <div key={i} className={cn(
            "flex gap-2",
            log.startsWith('ERROR') ? "text-red-400" : 
            log.startsWith('SUCCESS') ? "text-emerald-400" : 
            log.startsWith('AGENT') ? "text-blue-400" : "text-zinc-500"
          )}>
            <span className="opacity-30">[{new Date().toLocaleTimeString([], { hour12: false })}]</span>
            <span>{log}</span>
          </div>
        ))}
        {status !== 'idle' && status !== 'completed' && status !== 'error' && (
          <div className="flex items-center gap-2 text-emerald-500/70 animate-pulse">
            <span>_</span>
            <span className="h-3 w-1 bg-emerald-500"></span>
          </div>
        )}
      </div>
    </div>
  );
};
