import { create } from 'zustand'

const useUserStore = create((set) => ({
    email: '',
    contrasena: '',
    setEmail: (email) => set({ email }),
    setContrasena: (contrasena) => set({ contrasena }),
}))

export default useUserStore