import { create } from 'zustand';
import { useShallow } from 'zustand/react/shallow';

const useFeedbackStore = create(set => ({
  good: 0,
  neutral: 0,
  bad: 0,
  actions: {
    goodIncrement: () => set(state => ({ good: state.good + 1 })),
    neutralIncrement: () => set(state => ({ neutral: state.neutral + 1 })),
    badIncrement: () => set(state => ({ bad: state.bad + 1 })),
  },
}));

export const useValue = () => useFeedbackStore(useShallow(state => ({
  good: state.good,
  neutral: state.neutral,
  bad: state.bad,
})));

export const useFeedbackControls = () => useFeedbackStore(state => state.actions)