import { GoogleGenAI, Type } from "@google/genai";
import { AppRequirement, SystemDesign, FileNode } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export class AppGeneratorService {
  private model = "gemini-3.1-pro-preview";

  async analyzeRequirements(userInput: string): Promise<AppRequirement> {
    const response = await ai.models.generateContent({
      model: this.model,
      contents: `Analyze the following user requirement for a web application and extract structured information.
      User Input: "${userInput}"
      
      Return a JSON object with:
      - name: A catchy name for the app
      - description: A detailed description
      - features: Array of key features
      - roles: Array of user roles (e.g., Admin, User)
      - techStack: { frontend: "React + Tailwind", backend: "Node.js + Express", database: "MongoDB", auth: "JWT" } (adjust based on needs but keep it modern)`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            description: { type: Type.STRING },
            features: { type: Type.ARRAY, items: { type: Type.STRING } },
            roles: { type: Type.ARRAY, items: { type: Type.STRING } },
            techStack: {
              type: Type.OBJECT,
              properties: {
                frontend: { type: Type.STRING },
                backend: { type: Type.STRING },
                database: { type: Type.STRING },
                auth: { type: Type.STRING },
              }
            }
          },
          required: ["name", "description", "features", "roles", "techStack"]
        }
      }
    });

    return JSON.parse(response.text);
  }

  async designSystem(requirement: AppRequirement): Promise<SystemDesign> {
    const response = await ai.models.generateContent({
      model: this.model,
      contents: `Design the system architecture for the following application:
      Name: ${requirement.name}
      Description: ${requirement.description}
      Features: ${requirement.features.join(", ")}
      Tech Stack: ${JSON.stringify(requirement.techStack)}
      
      Return a JSON object with:
      - architecture: A high-level description of the architecture
      - apiEndpoints: Array of objects with { method, path, description }
      - folderStructure: A simplified representation of the project structure as an array of FileNode objects.
        FileNode: { name: string, type: "file" | "directory", children?: FileNode[] }
        Focus on the core files: server.ts, models/, controllers/, routes/, src/App.tsx, src/components/`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            architecture: { type: Type.STRING },
            apiEndpoints: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  method: { type: Type.STRING },
                  path: { type: Type.STRING },
                  description: { type: Type.STRING }
                }
              }
            },
            folderStructure: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  type: { type: Type.STRING },
                  children: { type: Type.ARRAY, items: { type: Type.OBJECT } } // Recursive but simplified for schema
                }
              }
            }
          }
        }
      }
    });

    return JSON.parse(response.text);
  }

  async generateFileContent(filePath: string, requirement: AppRequirement, design: SystemDesign): Promise<string> {
    const response = await ai.models.generateContent({
      model: this.model,
      contents: `Generate the full source code for the file: "${filePath}"
      Application: ${requirement.name}
      Description: ${requirement.description}
      Tech Stack: ${JSON.stringify(requirement.techStack)}
      API Context: ${JSON.stringify(design.apiEndpoints)}
      
      Requirements:
      - Production-ready, clean code
      - Include necessary imports
      - Add helpful comments
      - No placeholders
      - If it's a backend file, use Express/Node
      - If it's a frontend file, use React/Tailwind
      
      Return ONLY the raw code for the file.`,
    });

    return response.text;
  }
}

export const generatorService = new AppGeneratorService();
