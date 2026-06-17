export const PROJECT_THUMBNAILS = {
  p1: '/main-pro-no1.png',
  p3: '/miri-eat.png',
}

export const DEFAULT_PROJECTS = [
  {
    id: 'p1',
    category: '개인 프로젝트',
    title: 'TOCOBO CLONE',
    desc: 'TOCOBO 웹 사이트를 기반으로 한 테슬라 이미지를 사용한 웹사이트입니다.',
    actions: ['GitHub', 'Demo'],
    tags: ['Next.js'],
    gradient: 'linear-gradient(135deg, #1c283f, #8f2637)',
    link: 'https://tocobo-clone-ver-tesla-copy.vercel.app',
    thumbnail: PROJECT_THUMBNAILS.p1,
  },
  {
    id: 'p3',
    category: '풀스택 프로젝트',
    title: 'Storyteller',
    desc: '카카오 OAuth 로그인으로 오늘 먹은 식사를 사진(S3)과 함께 기록하는 풀스택 식단 다이어리 서비스입니다. Spring Boot REST API와 React SPA를 Docker Compose로 묶어 배포했습니다.',
    actions: ['GitHub', 'Live'],
    tags: ['Spring Boot', 'React', 'MySQL', 'AWS S3', 'Docker'],
    gradient: 'linear-gradient(135deg, #341052, #8d6bff)',
    link: 'http://www.storyteller.r-e.kr/',
    thumbnail: PROJECT_THUMBNAILS.p3,
  },
]

export const PROJECTS_TITLE = '주요 프로젝트'
export const PROJECT_LINK_PLACEHOLDER = '링크 준비중'
