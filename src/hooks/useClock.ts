import { useEffect, useState } from 'react'

const fmt = new Intl.DateTimeFormat('fr-FR', {
  timeZone: 'Africa/Brazzaville',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
})

/** Heure locale de Brazzaville (UTC+1), mise à jour chaque seconde. */
export function useClock() {
  const [time, setTime] = useState(() => fmt.format(new Date()))
  useEffect(() => {
    const id = setInterval(() => setTime(fmt.format(new Date())), 1000)
    return () => clearInterval(id)
  }, [])
  return time
}
