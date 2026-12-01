export default defineNuxtPlugin(() => {
  const { profile, signedIn, notice } = useWorkflow()
  onNuxtReady(() => {
    try {
      const raw = localStorage.getItem('workflow-v2') ?? localStorage.getItem('workflow-v1')
      if (raw) {
        const saved: { profile?: typeof profile.value; signedIn?: boolean } = JSON.parse(raw)
        if (typeof saved.profile?.name === 'string' && typeof saved.profile.email === 'string') profile.value = saved.profile
        signedIn.value = saved.signedIn === true
      }
    } catch {
      notice.value = 'Не удалось прочитать сохранённые настройки профиля.'
    }
    watch([profile, signedIn], () => {
      try {
        localStorage.setItem('workflow-v2', JSON.stringify({ profile: profile.value, signedIn: signedIn.value }))
      } catch {
        notice.value = 'Хранилище браузера недоступно. Изменения сохранятся до закрытия страницы.'
      }
    }, { deep: true })
  })
})
