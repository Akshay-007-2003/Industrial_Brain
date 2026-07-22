import { create } from 'zustand'

export interface Profile {
  name: string
  email: string
  role: string
  plant: string
  phone: string
}

interface ProfileState {
  profile: Profile
  setProfile: (p: Profile) => void
}

export const useProfileStore = create<ProfileState>((set) => ({
  profile: {
    name: 'Arjun Mehta',
    email: 'arjun.mehta@bharatsteel.in',
    role: 'Plant Engineer',
    plant: 'Bharat Steel Plant, Unit 3',
    phone: '+91 98765 43210',
  },
  setProfile: (profile) => set({ profile }),
}))
