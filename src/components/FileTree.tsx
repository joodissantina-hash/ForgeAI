import React from 'react';
import { Folder, File, ChevronRight, ChevronDown } from 'lucide-react';
import { FileNode } from '../types';
import { cn } from '../lib/utils';

interface FileTreeProps {
  nodes: FileNode[];
  onFileSelect: (path: string) => void;
  selectedPath?: string;
  currentPath?: string;
}

export const FileTree: React.FC<FileTreeProps> = ({ nodes, onFileSelect, selectedPath, currentPath = '' }) => {
  const [openDirs, setOpenDirs] = React.useState<Record<string, boolean>>({ '': true });

  const toggleDir = (path: string) => {
    setOpenDirs(prev => ({ ...prev, [path]: !prev[path] }));
  };

  return (
    <div className="font-mono text-sm select-none">
      {nodes.map((node) => {
        const fullPath = `${currentPath}${currentPath ? '/' : ''}${node.name}`;
        const isOpen = openDirs[fullPath];

        if (node.type === 'directory') {
          return (
            <div key={fullPath}>
              <div
                className="flex items-center gap-2 px-2 py-1 hover:bg-zinc-800 cursor-pointer rounded transition-colors text-zinc-400 hover:text-zinc-200"
                onClick={() => toggleDir(fullPath)}
              >
                {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                <Folder size={14} className="text-emerald-500" />
                <span>{node.name}</span>
              </div>
              {isOpen && node.children && (
                <div className="ml-4 border-l border-zinc-800">
                  <FileTree
                    nodes={node.children}
                    onFileSelect={onFileSelect}
                    selectedPath={selectedPath}
                    currentPath={fullPath}
                  />
                </div>
              )}
            </div>
          );
        }

        return (
          <div
            key={fullPath}
            className={cn(
              "flex items-center gap-2 px-2 py-1 hover:bg-zinc-800 cursor-pointer rounded transition-colors ml-4",
              selectedPath === fullPath ? "bg-emerald-500/10 text-emerald-400 border-r-2 border-emerald-500" : "text-zinc-400 hover:text-zinc-200"
            )}
            onClick={() => onFileSelect(fullPath)}
          >
            <File size={14} />
            <span>{node.name}</span>
          </div>
        );
      })}
    </div>
  );
};
