export function useWorkflow() {
  const profile = useState('profile', () => ({ name: 'Анна Кузнецова', email: '0000@mail.demo', density: 'comfortable' }))
  const signedIn = useState('signedIn', () => false)
  const notice = useState('notice', () => '')
  return { profile, signedIn, notice }
}
