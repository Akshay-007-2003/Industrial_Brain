import { create } from 'zustand'

export interface PlantState {
  selectedPlant: string
  setSelectedPlant: (plant: string) => void
}

export const usePlantStore = create<PlantState>((set) => ({
  selectedPlant: 'Unit 3 — Rolling Mill',
  setSelectedPlant: (selectedPlant) => set({ selectedPlant }),
}))
