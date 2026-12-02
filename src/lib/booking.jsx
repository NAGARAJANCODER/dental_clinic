import { createContext, useContext, useState } from 'react'

/** Shares the treatment chosen in Services with the appointment form. */
const BookingContext = createContext(null)

export function BookingProvider({ children }) {
  const [service, setService] = useState('')
  return <BookingContext.Provider value={{ service, setService }}>{children}</BookingContext.Provider>
}

export const useBooking = () => useContext(BookingContext)
