import { create } from 'zustand'
import type { DynamicNode, DynamicNodeType } from '@/types/claim'

interface ClaimStore {
  dynamicNodes: DynamicNode[]
  aiExplanations: Record<string, string>
  insertNode: (afterIndex: number, type: DynamicNodeType) => void
  removeNode: (id: string) => void
  setAIExplanation: (key: string, explanation: string) => void
}

export const useClaimStore = create<ClaimStore>((set) => ({
  dynamicNodes: [],
  aiExplanations: {},

  insertNode: (afterIndex, type) =>
    set((state) => ({
      dynamicNodes: [
        ...state.dynamicNodes,
        {
          id: `${type}-${Date.now()}`,
          type,
          insertedAfterIndex: afterIndex,
          content: '',
          fileName: undefined,
          analysisResult: null,
        },
      ],
    })),

  removeNode: (id) =>
    set((state) => ({
      dynamicNodes: state.dynamicNodes.filter((n) => n.id !== id),
    })),

  setAIExplanation: (key, explanation) =>
    set((state) => ({
      aiExplanations: { ...state.aiExplanations, [key]: explanation },
    })),
}))
