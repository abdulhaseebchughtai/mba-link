import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface DemoRequest {
  id: string;
  firstName: string;
  lastName: string;
  jobTitle: string;
  email: string;
  phone: string;
  districtName: string;
  isUsDistrict: boolean;
  implementationTimeline: string;
  message: string;
  status: 'pending' | 'confirmed';
  createdAt: string;
}

export interface DemoDraft {
  firstName: string;
  lastName: string;
  jobTitle: string;
  email: string;
  phone: string;
  districtName: string;
  isUsDistrict: 'yes' | 'no' | '';
  implementationTimeline: string;
  message: string;
}

interface DemoRequestState {
  currentStep: number;
  draft: Partial<DemoDraft>;
  requests: DemoRequest[];
  isSubmitted: boolean;
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  updateDraft: (data: Partial<DemoDraft>) => void;
  submit: () => void;
  reset: () => void;
}

const emptyDraft: Partial<DemoDraft> = {};
const TOTAL_STEPS = 3;

export const useDemoRequestStore = create<DemoRequestState>()(
  persist(
    (set, get) => ({
      currentStep: 1,
      draft: emptyDraft,
      requests: [],
      isSubmitted: false,

      setStep: (step) => set({ currentStep: step }),
      nextStep: () => set({ currentStep: Math.min(get().currentStep + 1, TOTAL_STEPS) }),
      prevStep: () => set({ currentStep: Math.max(get().currentStep - 1, 1) }),
      updateDraft: (data) => set({ draft: { ...get().draft, ...data } }),
      submit: () => {
        const { draft, requests } = get();
        const entry: DemoRequest = {
          id: `demo-${Date.now()}`,
          firstName: draft.firstName ?? '',
          lastName: draft.lastName ?? '',
          jobTitle: draft.jobTitle ?? '',
          email: draft.email ?? '',
          phone: draft.phone ?? '',
          districtName: draft.districtName ?? '',
          isUsDistrict: draft.isUsDistrict === 'yes',
          implementationTimeline: draft.implementationTimeline ?? '',
          message: draft.message ?? '',
          status: 'pending',
          createdAt: new Date().toISOString(),
        };
        set({ requests: [entry, ...requests], isSubmitted: true, currentStep: 1, draft: emptyDraft });
      },
      reset: () => set({ currentStep: 1, draft: emptyDraft, isSubmitted: false }),
    }),
    {
      name: 'mba-demo-requests',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({ requests: s.requests }),
    }
  )
);
