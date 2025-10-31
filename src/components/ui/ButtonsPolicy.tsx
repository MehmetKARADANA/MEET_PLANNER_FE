import { createContext, useContext } from 'react'

export type ButtonsMode = 'text' | 'icon'

interface ButtonsPolicyValue {
  mode: ButtonsMode
}

const ButtonsPolicyContext = createContext<ButtonsPolicyValue | null>(null)

export function ButtonsPolicyProvider({ mode, children }: { mode: ButtonsMode, children: React.ReactNode }) {
  return (
    <ButtonsPolicyContext.Provider value={{ mode }}>
      {children}
    </ButtonsPolicyContext.Provider>
  )
}

export function useButtonsPolicy() {
  return useContext(ButtonsPolicyContext)
}


