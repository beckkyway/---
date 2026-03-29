import { useEffect, useLayoutEffect } from 'react'

// useLayoutEffect throws on server; useEffect is safe everywhere.
// This hook uses useLayoutEffect on client and useEffect on server.
const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect

export default useIsomorphicLayoutEffect
