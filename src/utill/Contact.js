export const CONTACT_INFO = [
  { icon: '📧', label: 'Email', value: 'qlsl9042@gmail.com' },
  { icon: '🐙', label: 'GitHub', value: 'github.com/bingak' },
  { icon: '💼', label: 'LinkedIn', value: '송현빈' },
  { icon: '📝', label: '기술 블로그', value: 'Velog' },
]

export const CONTACT_COPY = {
  title: '함께 만들어봐요',
  sub: '새로운 인연을 환영합니다🚀',
  placeholders: {
    name: '홍길동',
    email: 'example@email.com',
    subject: '협업 제안드립니다',
    message: '안녕하세요! 프로젝트 관련하여 이야기 나눠보고 싶어서 연락드립니다...',
  },
  submitIdle: '메시지 보내기',
  submitSending: '전송 중...',
  submitDone: '전송 완료',
  submitSuccess: '메시지가 전송되었습니다. 확인 후 연락드릴게요.',
  submitError: '전송에 실패했습니다. 잠시 후 다시 시도해주세요.',
  configMissing: 'Formspree 주소가 설정되지 않았습니다. VITE_FORMSPREE_ENDPOINT를 확인해주세요.',
  doneTimeout: 2500,
}
