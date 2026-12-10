import { createContext, useContext } from 'react'

/** Opens the "order by phone" dialog from anywhere on the site. */
export const OrderContext = createContext<{ open: () => void }>({ open: () => {} })

export function useOrder() {
  return useContext(OrderContext)
}
