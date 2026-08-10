export const PROJECT_THUMBNAILS = {
  p3: '/miri-eat.png',
  smartRad: 'https://raw.githubusercontent.com/bingak36/SMART_RAD/main/frontend/src/app/opengraph-image.png',
  coolRoute: 'https://raw.githubusercontent.com/SeongMin-089/CoolRoute/main/public/og-image.png',
}

export const DEFAULT_PROJECTS = [
  {
    id: 'smart-rad',
    category: '팀 프로젝트 · 풀스택',
    title: 'SMART_RAD',
    desc: '학교의 인사·근태·급여·휴가 업무를 하나로 연결한 HR SaaS/ERP입니다. Next.js 대시보드와 Spring Boot REST API, MySQL을 Docker Compose 환경으로 구성했습니다.',
    role: '담당: 카카오 OAuth 연동 · 근태/급여 엑셀 내보내기 API 및 UI 연결 · 테스트',
    actions: ['GitHub'],
    highlights: [
      '카카오 OAuth와 JWT를 연결한 로그인 흐름 구현',
      '근태·급여 엑셀 출력 기능을 API부터 화면까지 연동',
    ],
    tags: ['Next.js', 'TypeScript', 'Spring Boot', 'MySQL', 'Docker', 'JWT'],
    gradient: 'linear-gradient(135deg, #102a43, #2f80ed)',
    link: 'https://github.com/bingak36/SMART_RAD',
    thumbnail: PROJECT_THUMBNAILS.smartRad,
  },
  {
    id: 'cool-route',
    category: '팀 프로젝트 · 프론트엔드',
    title: 'CoolRoute',
    desc: '점주·배송기사·물류센터를 역할별 화면으로 나눈 편의점 콜드체인 물류 관리 웹 서비스입니다. 기업 소개부터 발주·배송·입출고·온도 관리 흐름을 반응형 UI로 구성했습니다.',
    role: '담당: 솔루션 섹션 컴포넌트 설계 · 히어로 이미지 스타일링 · 통합 관리 레이아웃 개선',
    actions: ['GitHub'],
    highlights: [
      '통합 관리·온도 모니터링·역할별 관리 섹션을 컴포넌트로 분리',
      '공유 스타일 체계와 반응형 레이아웃을 적용',
    ],
    tags: ['React', 'TypeScript', 'Vite', 'React Router', 'SCSS'],
    gradient: 'linear-gradient(135deg, #073b4c, #06d6a0)',
    link: 'https://github.com/SeongMin-089/CoolRoute',
    thumbnail: PROJECT_THUMBNAILS.coolRoute,
  },
  {
    id: 'p3',
    category: '개인 프로젝트 · 풀스택',
    title: 'Storyteller',
    desc: '하루의 식사를 사진과 함께 기록하고 다시 확인할 수 있는 풀스택 식단 다이어리입니다. Kakao OAuth 인증부터 Spring Boot REST API, React SPA, MySQL 데이터 저장, AWS S3 이미지 업로드를 연결하고 Docker Compose로 실행·배포 환경을 구성했습니다.',
    role: '개인 개발: React 화면 · Spring Boot API · MySQL · 이미지 저장 · 배포 환경 전 과정 구현',
    actions: ['Live'],
    highlights: [
      'Kakao OAuth 로그인과 식사 기록 생성·조회 흐름을 연결',
      'AWS S3 이미지 저장과 Docker Compose 기반 배포 환경 구성',
    ],
    tags: ['React', 'Spring Boot', 'MySQL', 'Kakao OAuth', 'AWS S3', 'Docker'],
    gradient: 'linear-gradient(135deg, #341052, #8d6bff)',
    link: 'http://www.storyteller.r-e.kr/',
    thumbnail: PROJECT_THUMBNAILS.p3,
  },
]

export const PROJECTS_TITLE = '주요 프로젝트'
export const PROJECT_LINK_PLACEHOLDER = '링크 준비중'
