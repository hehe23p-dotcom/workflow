export function useDebounce<T>(callback: (value: T) => void, delay: number) {
  let timer: ReturnType<typeof setTimeout> | undefined
  function cancel() {
    clearTimeout(timer)
    timer = undefined
  }
  onScopeDispose(cancel)
  function schedule(value: T) {
    cancel()
    timer = setTimeout(() => {
      timer = undefined
      callback(value)
    }, delay)
  }
  return { schedule, cancel }
}
