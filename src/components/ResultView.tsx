import React from 'react';
import { FileTree } from './FileTree';
import { CodeViewer } from './CodeViewer';
import { GenerationLogs } from './GenerationLogs';
import { AppRequirement, SystemDesign, FileNode, GenerationState } from '../types';
import { Layout, Database, Server, Monitor, Download, ExternalLink, ChevronLeft, Zap } from 'lucide-react';
import { cn } from '../lib/utils';

interface ResultViewProps {
  state: GenerationState;
  onBack: () => void;
  onFileSelect: (path: string) => void;
  selectedFile: { path: string; content: string } | null;
}

export const ResultView: React.FC<ResultViewProps> = ({ state, onBack, onFileSelect, selectedFile }) => {
  const { requirement, design, files, logs, step } = state;

  if (!requirement || !design) return null;

  return (
    <div className="flex flex-col h-screen bg-zinc-950 text-zinc-100">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-zinc-900/50">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-zinc-800 rounded-lg transition-colors text-zinc-400 hover:text-zinc-100"
          >
            <ChevronLeft size={20} />
          </button>
          <div>
            <h1 className="text-xl font-bold text-emerald-500">{requirement.name}</h1>
            <p className="text-xs text-zinc-500">Full-Stack Generation Result</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm font-medium transition-colors">
            <Download size={16} />
            <span>Export ZIP</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-black rounded-lg text-sm font-bold transition-colors">
            <ExternalLink size={16} />
            <span>Deploy App</span>
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar: File Tree */}
        <aside className="w-72 border-r border-zinc-800 flex flex-col bg-zinc-900/30">
          <div className="p-4 border-b border-zinc-800">
            <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500">Project Files</h2>
          </div>
          <div className="flex-1 overflow-auto p-2">
            <FileTree nodes={files} onFileSelect={onFileSelect} selectedPath={selectedFile?.path} />
          </div>
        </aside>

        {/* Main Content: Code Viewer & Architecture */}
        <main className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 flex overflow-hidden">
            {/* Code Editor Area */}
            <div className="flex-1 p-4 overflow-hidden">
              {selectedFile ? (
                <CodeViewer code={selectedFile.content} fileName={selectedFile.path} />
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-zinc-600 space-y-4">
                  <Monitor size={48} strokeWidth={1} />
                  <p>Select a file to view its source code</p>
                </div>
              )}
            </div>

            {/* Info Panel */}
            <aside className="w-96 border-l border-zinc-800 flex flex-col bg-zinc-900/30 overflow-auto custom-scrollbar">
              <div className="p-6 space-y-8">
                {/* Tech Stack */}
                <section>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-500 mb-4">Tech Stack</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-zinc-900 rounded-lg border border-zinc-800">
                      <Layout size={16} className="text-blue-400 mb-2" />
                      <div className="text-[10px] text-zinc-500 uppercase">Frontend</div>
                      <div className="text-xs font-medium">{requirement.techStack.frontend}</div>
                    </div>
                    <div className="p-3 bg-zinc-900 rounded-lg border border-zinc-800">
                      <Server size={16} className="text-purple-400 mb-2" />
                      <div className="text-[10px] text-zinc-500 uppercase">Backend</div>
                      <div className="text-xs font-medium">{requirement.techStack.backend}</div>
                    </div>
                    <div className="p-3 bg-zinc-900 rounded-lg border border-zinc-800">
                      <Database size={16} className="text-orange-400 mb-2" />
                      <div className="text-[10px] text-zinc-500 uppercase">Database</div>
                      <div className="text-xs font-medium">{requirement.techStack.database}</div>
                    </div>
                    <div className="p-3 bg-zinc-900 rounded-lg border border-zinc-800">
                      <Zap size={16} className="text-yellow-400 mb-2" />
                      <div className="text-[10px] text-zinc-500 uppercase">Auth</div>
                      <div className="text-xs font-medium">{requirement.techStack.auth}</div>
                    </div>
                  </div>
                </section>

                {/* API Endpoints */}
                <section>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-500 mb-4">API Endpoints</h3>
                  <div className="space-y-2">
                    {design.apiEndpoints.map((ep, i) => (
                      <div key={i} className="p-3 bg-zinc-900/50 rounded-lg border border-zinc-800/50 text-xs">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={cn(
                            "px-1.5 py-0.5 rounded font-bold text-[10px]",
                            ep.method === 'GET' ? "bg-blue-500/20 text-blue-400" :
                            ep.method === 'POST' ? "bg-emerald-500/20 text-emerald-400" :
                            "bg-orange-500/20 text-orange-400"
                          )}>{ep.method}</span>
                          <code className="text-zinc-300">{ep.path}</code>
                        </div>
                        <p className="text-zinc-500 leading-relaxed">{ep.description}</p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Architecture */}
                <section>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-500 mb-4">Architecture</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed bg-zinc-900/50 p-4 rounded-lg border border-zinc-800/50">
                    {design.architecture}
                  </p>
                </section>
              </div>
            </aside>
          </div>

          {/* Bottom Panel: Logs */}
          <div className="h-48 border-t border-zinc-800 p-4 bg-black/50">
            <GenerationLogs logs={logs} status={step} />
          </div>
        </main>
      </div>
    </div>
  );
};
