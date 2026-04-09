import React, { useState, useCallback } from 'react';
import { Sparkles, Terminal, Rocket, ShieldCheck, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { RequirementForm } from './components/RequirementForm';
import { GenerationLogs } from './components/GenerationLogs';
import { ResultView } from './components/ResultView';
import { generatorService } from './services/gemini';
import { GenerationState, FileNode } from './types';

export default function App() {
  const [state, setState] = useState<GenerationState>({
    step: 'idle',
    logs: [],
    files: [],
  });

  const [selectedFile, setSelectedFile] = useState<{ path: string; content: string } | null>(null);

  const addLog = (message: string) => {
    setState(prev => ({ ...prev, logs: [...prev.logs, message] }));
  };

  const handleGenerate = async (input: string) => {
    setState({
      step: 'analyzing',
      logs: ['[AGENT] Requirement Analyzer initialized.'],
      files: [],
    });

    try {
      // Step 1: Analyze
      addLog(`[AGENT] Analyzing requirement: "${input.substring(0, 50)}..."`);
      const requirement = await generatorService.analyzeRequirements(input);
      addLog(`SUCCESS: Requirements extracted for "${requirement.name}".`);
      setState(prev => ({ ...prev, step: 'designing', requirement }));

      // Step 2: Design
      addLog('[AGENT] System Designer initialized.');
      addLog('[AGENT] Designing architecture and folder structure...');
      const design = await generatorService.designSystem(requirement);
      addLog('SUCCESS: System design completed.');
      setState(prev => ({ ...prev, step: 'generating', design, files: design.folderStructure }));

      // Step 3: Generate Code
      addLog('[AGENT] Code Generator initialized.');
      const updatedFiles = [...design.folderStructure];
      
      const processNodes = async (nodes: FileNode[], currentPath = '') => {
        for (const node of nodes) {
          const fullPath = `${currentPath}${currentPath ? '/' : ''}${node.name}`;
          if (node.type === 'file') {
            addLog(`[AGENT] Generating code for ${fullPath}...`);
            const content = await generatorService.generateFileContent(fullPath, requirement, design);
            node.content = content;
            addLog(`SUCCESS: ${node.name} generated.`);
          } else if (node.children) {
            await processNodes(node.children, fullPath);
          }
        }
      };

      await processNodes(updatedFiles);
      setState(prev => ({ ...prev, step: 'completed', files: updatedFiles }));
      addLog('SUCCESS: Full-stack application generated successfully.');

    } catch (error) {
      console.error(error);
      const errorMsg = error instanceof Error ? error.message : 'An unknown error occurred';
      addLog(`ERROR: ${errorMsg}`);
      setState(prev => ({ ...prev, step: 'error', error: errorMsg }));
    }
  };

  const findFileByPath = (nodes: FileNode[], path: string, currentPath = ''): FileNode | null => {
    for (const node of nodes) {
      const fullPath = `${currentPath}${currentPath ? '/' : ''}${node.name}`;
      if (fullPath === path) return node;
      if (node.children) {
        const found = findFileByPath(node.children, path, fullPath);
        if (found) return found;
      }
    }
    return null;
  };

  const handleFileSelect = (path: string) => {
    const file = findFileByPath(state.files, path);
    if (file && file.content) {
      setSelectedFile({ path, content: file.content });
    }
  };

  if (state.step === 'completed' || (state.step === 'generating' && state.files.length > 0)) {
    return (
      <ResultView 
        state={state} 
        onBack={() => setState({ step: 'idle', logs: [], files: [] })} 
        onFileSelect={handleFileSelect}
        selectedFile={selectedFile}
      />
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 border-b border-zinc-900">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Cpu className="text-black" size={24} />
          </div>
          <span className="text-2xl font-black tracking-tighter">FORGE<span className="text-emerald-500">AI</span></span>
        </div>
        <div className="flex items-center gap-6 text-sm font-medium text-zinc-400">
          <a href="#" className="hover:text-emerald-500 transition-colors">Documentation</a>
          <a href="#" className="hover:text-emerald-500 transition-colors">Templates</a>
          <button className="bg-zinc-900 border border-zinc-800 px-4 py-2 rounded-lg hover:bg-zinc-800 transition-all">
            Sign In
          </button>
        </div>
      </nav>

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12 max-w-6xl mx-auto w-full">
        <AnimatePresence mode="wait">
          {state.step === 'idle' ? (
            <motion.div
              key="idle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full space-y-12 text-center"
            >
              <div className="space-y-4">
                <h2 className="text-5xl md:text-7xl font-black tracking-tight leading-none">
                  Forge the Future of <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">
                    Web Development
                  </span>
                </h2>
                <p className="text-zinc-500 text-lg md:text-xl max-w-2xl mx-auto">
                  Our multi-agent AI system transforms your ideas into production-ready, 
                  full-stack applications in seconds.
                </p>
              </div>

              <RequirementForm onSubmit={handleGenerate} isLoading={false} />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
                <div className="p-6 glass-panel text-left space-y-4">
                  <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-400">
                    <Terminal size={24} />
                  </div>
                  <h3 className="font-bold text-lg">Multi-Agent Workflow</h3>
                  <p className="text-sm text-zinc-500">Specialized agents for analysis, design, and code generation work in sequence.</p>
                </div>
                <div className="p-6 glass-panel text-left space-y-4">
                  <div className="w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center text-emerald-400">
                    <ShieldCheck size={24} />
                  </div>
                  <h3 className="font-bold text-lg">Production Ready</h3>
                  <p className="text-sm text-zinc-500">Generates clean, modular code following industry best practices and security standards.</p>
                </div>
                <div className="p-6 glass-panel text-left space-y-4">
                  <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center text-purple-400">
                    <Rocket size={24} />
                  </div>
                  <h3 className="font-bold text-lg">Instant Deployment</h3>
                  <p className="text-sm text-zinc-500">One-click deployment to cloud providers with pre-configured Docker environments.</p>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="processing"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-4xl space-y-8"
            >
              <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-bold uppercase tracking-widest">
                  <Sparkles size={12} />
                  <span>Forging in Progress</span>
                </div>
                <h2 className="text-3xl font-bold">Assembling your application...</h2>
                <p className="text-zinc-500">Our agents are collaborating to build your vision.</p>
              </div>

              <div className="h-96">
                <GenerationLogs logs={state.logs} status={state.step} />
              </div>

              {state.step === 'error' && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm text-center">
                  {state.error}
                  <button 
                    onClick={() => setState({ step: 'idle', logs: [], files: [] })}
                    className="ml-4 underline font-bold"
                  >
                    Try Again
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="py-8 border-t border-zinc-900 text-center text-zinc-600 text-sm">
        <p>© 2026 ForgeAI. Powered by Gemini 3.1 Pro.</p>
      </footer>
    </div>
  );
}
