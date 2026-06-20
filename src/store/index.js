import { create } from 'zustand';

export const useAppStore = create((set) => ({
  isLoading: false,
  theme: 'dark',
  
  contactForm: {
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  },
  
  setLoading: (loading) => set({ isLoading: loading }),
  setTheme: (theme) => set({ theme }),
  updateContactForm: (data) => set((state) => ({
    contactForm: { ...state.contactForm, ...data }
  })),
  resetContactForm: () => set({
    contactForm: { name: '', email: '', phone: '', service: '', message: '' }
  })
}));