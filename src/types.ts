export interface AppRequirement {
  name: string;
  description: string;
  features: string[];
  roles: string[];
  techStack: {
    frontend: string;
    backend: string;
    database: string;
    auth: string;
  };
}

export interface FileNode {
  name: string;
  type: 'file' | 'directory';
  content?: string;
  children?: FileNode[];
}

export interface SystemDesign {
  architecture: string;
  folderStructure: FileNode[];
  apiEndpoints: {
    method: string;
    path: string;
    description: string;
  }[];
}

export interface GenerationState {
  step: 'idle' | 'analyzing' | 'designing' | 'generating' | 'validating' | 'completed' | 'error';
  logs: string[];
  requirement?: AppRequirement;
  design?: SystemDesign;
  files: FileNode[];
  error?: string;
}
