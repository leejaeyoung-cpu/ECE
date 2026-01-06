# 🎓 입시 학원 LMS 플랫폼 (Academy Learning Management System)

## 📌 프로젝트 개요

중고등학생을 위한 200명 규모 입시 학원을 위한 종합 학습 관리 시스템입니다.
대형 온라인 학원 플랫폼(메가스터디, 이투스 등)의 핵심 기능을 참고하여 설계되었습니다.

### 주요 특징
- ✅ **회원 관리**: 학생, 학부모, 강사, 관리자 역할 구분
- ✅ **온라인 강의**: 동영상 강의 시청 및 진도 관리
- ✅ **출결 관리**: 실시간 출석 체크 및 통계
- ✅ **성적 관리**: 시험 성적 입력 및 분석
- ✅ **과제 시스템**: 과제 출제, 제출, 채점
- ✅ **관리자 대시보드**: 통합 관리 시스템
- ✅ **모바일 반응형**: 모든 기기에서 최적화된 UI

## 🏗️ 시스템 아키텍처

```
┌─────────────────────────────────────────────────────────┐
│                     클라이언트 계층                        │
│  (Next.js + React + TailwindCSS - 반응형 웹)              │
│                                                           │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐ │
│  │  학생    │  │ 학부모   │  │  강사    │  │ 관리자   │ │
│  │  포털    │  │  포털    │  │  포털    │  │  포털    │ │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘ │
└─────────────────────────────────────────────────────────┘
                         │
                         ↓
┌─────────────────────────────────────────────────────────┐
│                    API 계층 (RESTful)                     │
│              (Next.js API Routes + Express)              │
│                                                           │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐ │
│  │  인증    │  │  회원    │  │  강의    │  │  성적    │ │
│  │   API    │  │   API    │  │   API    │  │   API    │ │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘ │
└─────────────────────────────────────────────────────────┘
                         │
                         ↓
┌─────────────────────────────────────────────────────────┐
│                   비즈니스 로직 계층                       │
│                  (서비스 & 컨트롤러)                      │
└─────────────────────────────────────────────────────────┘
                         │
                         ↓
┌─────────────────────────────────────────────────────────┐
│                    데이터 계층                            │
│                                                           │
│  ┌──────────────────┐        ┌──────────────────┐       │
│  │   PostgreSQL     │        │   File Storage   │       │
│  │  (메인 데이터)    │        │  (동영상/자료)    │       │
│  └──────────────────┘        └──────────────────┘       │
└─────────────────────────────────────────────────────────┘
```

## 🛠️ 기술 스택

### Frontend
- **Framework**: Next.js 14+ (App Router)
- **UI Library**: React 18+
- **Styling**: TailwindCSS
- **State Management**: React Context API + React Query
- **Form Handling**: React Hook Form
- **Charts**: Recharts / Chart.js
- **Video Player**: React Player

### Backend
- **Runtime**: Node.js
- **API Framework**: Next.js API Routes (또는 Express)
- **Authentication**: NextAuth.js (JWT)
- **ORM**: Prisma
- **Validation**: Zod

### Database
- **Main DB**: PostgreSQL
- **Caching**: Redis (선택사항)

### Storage
- **초기**: YouTube 임베드 또는 로컬 스토리지
- **상용화**: AWS S3 + CloudFront

### DevOps
- **Version Control**: Git + GitHub
- **Deployment**: Vercel (Frontend) / Railway or AWS (Backend)
- **CI/CD**: GitHub Actions

## 📁 프로젝트 구조

```
academy-lms/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/            # 인증 관련 페이지
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── (student)/         # 학생 포털
│   │   │   ├── dashboard/
│   │   │   ├── courses/
│   │   │   ├── assignments/
│   │   │   └── grades/
│   │   ├── (teacher)/         # 강사 포털
│   │   │   ├── dashboard/
│   │   │   ├── classes/
│   │   │   └── grading/
│   │   ├── (admin)/           # 관리자 포털
│   │   │   ├── dashboard/
│   │   │   ├── users/
│   │   │   ├── courses/
│   │   │   └── reports/
│   │   └── api/               # API Routes
│   │       ├── auth/
│   │       ├── users/
│   │       ├── courses/
│   │       ├── attendance/
│   │       └── grades/
│   ├── components/            # 재사용 컴포넌트
│   │   ├── ui/               # 기본 UI 컴포넌트
│   │   ├── layout/           # 레이아웃 컴포넌트
│   │   ├── forms/            # 폼 컴포넌트
│   │   └── charts/           # 차트 컴포넌트
│   ├── lib/                   # 유틸리티 함수
│   │   ├── db.ts             # 데이터베이스 연결
│   │   ├── auth.ts           # 인증 헬퍼
│   │   └── utils.ts          # 공통 유틸
│   ├── types/                 # TypeScript 타입 정의
│   ├── hooks/                 # 커스텀 React Hooks
│   └── styles/                # 글로벌 스타일
├── prisma/
│   ├── schema.prisma         # 데이터베이스 스키마
│   └── migrations/           # 마이그레이션 파일
├── public/                    # 정적 파일
│   ├── images/
│   └── videos/
├── docs/                      # 설계 문서
│   ├── ARCHITECTURE.md
│   ├── DATABASE_SCHEMA.md
│   ├── API_DESIGN.md
│   └── IMPLEMENTATION_PLAN.md
├── .env.local                # 환경 변수
├── .gitignore
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.js
```

## 👥 사용자 역할별 기능

### 학생 (Student)
- 📚 수강 중인 강의 목록 확인
- 🎥 온라인 강의 시청 (진도율 자동 저장)
- 📝 과제 확인 및 제출
- 📊 나의 성적 조회
- 📅 출결 현황 확인
- 💬 1:1 문의

### 학부모 (Parent)
- 👨‍👩‍👧 자녀 학습 현황 모니터링
- 📊 자녀 성적 조회
- 📅 자녀 출결 현황 확인
- 💰 수강료 납부 현황
- 📢 학원 공지사항 확인

### 강사 (Teacher)
- 📚 담당 강의 관리
- 📹 강의 자료 업로드
- 📝 과제 출제 및 채점
- ✅ 출석 체크
- 📊 성적 입력 및 관리
- 👥 수강생 목록 및 관리
- 📢 공지사항 등록

### 관리자 (Admin)
- 👥 회원 관리 (CRUD)
- 📚 강의 개설 및 관리
- 💰 수강 신청 및 결제 관리
- 📊 통합 통계 대시보드
- 📅 전체 출결 관리
- 📈 성적 통계 및 분석
- 📢 전체 공지사항 관리
- ⚙️ 시스템 설정

## 🗄️ 핵심 데이터베이스 테이블

- **users**: 사용자 정보 (학생, 강사, 관리자)
- **parents**: 학부모 정보
- **courses**: 강의 정보
- **enrollments**: 수강 신청
- **videos**: 강의 영상
- **video_progress**: 영상 시청 진도
- **assignments**: 과제
- **submissions**: 과제 제출
- **attendance**: 출결
- **grades**: 성적
- **announcements**: 공지사항
- **inquiries**: 1:1 문의

상세 스키마는 [DATABASE_SCHEMA.md](docs/DATABASE_SCHEMA.md) 참조

## 📡 주요 API 엔드포인트

### 인증
- `POST /api/auth/login` - 로그인
- `POST /api/auth/logout` - 로그아웃
- `POST /api/auth/register` - 회원가입

### 강의
- `GET /api/courses` - 강의 목록
- `GET /api/courses/:id` - 강의 상세
- `POST /api/courses` - 강의 생성 (관리자)
- `PUT /api/courses/:id` - 강의 수정 (관리자)

### 수강
- `POST /api/enrollments` - 수강 신청
- `GET /api/enrollments/my` - 나의 수강 목록

### 출결
- `POST /api/attendance` - 출석 체크
- `GET /api/attendance/:courseId` - 강의별 출결 조회

상세 API는 [API_DESIGN.md](docs/API_DESIGN.md) 참조

## 🎯 개발 로드맵

### Phase 1: 기반 구축 (1-2주)
- [x] 프로젝트 초기 설정
- [ ] Next.js + TypeScript 환경 구성
- [ ] 데이터베이스 스키마 설계 및 구현
- [ ] 기본 UI 컴포넌트 라이브러리 구축
- [ ] 인증 시스템 구현

### Phase 2: 핵심 기능 (2-3주)
- [ ] 회원 관리 시스템
- [ ] 강의 관리 및 수강 신청
- [ ] 온라인 강의 시청 기능
- [ ] 출결 관리 시스템

### Phase 3: 추가 기능 (2주)
- [ ] 과제 시스템
- [ ] 성적 관리
- [ ] 학부모 포털
- [ ] 관리자 대시보드

### Phase 4: 최적화 및 배포 (1주)
- [ ] 성능 최적화
- [ ] 보안 강화
- [ ] 테스트
- [ ] 배포 및 모니터링

## 🚀 시작하기

### 사전 요구사항
- Node.js 18+
- PostgreSQL 14+
- Git

### 설치 방법

```bash
# 1. 저장소 클론
git clone https://github.com/leejaeyoung-cpu/ECE.git
cd ECE

# 2. 의존성 설치
npm install

# 3. 환경 변수 설정
cp .env.example .env.local
# .env.local 파일 편집

# 4. 데이터베이스 마이그레이션
npx prisma migrate dev

# 5. 시드 데이터 생성 (선택사항)
npx prisma db seed

# 6. 개발 서버 실행
npm run dev
```

애플리케이션이 [http://localhost:3000](http://localhost:3000)에서 실행됩니다.

## 📖 문서

- [시스템 아키텍처](docs/ARCHITECTURE.md)
- [데이터베이스 스키마](docs/DATABASE_SCHEMA.md)
- [API 설계](docs/API_DESIGN.md)
- [구현 계획](docs/IMPLEMENTATION_PLAN.md)

## 🤝 기여

이 프로젝트는 학원 내부 사용을 위해 개발되었습니다.

## 📝 라이선스

Private - All Rights Reserved

## 📞 문의

프로젝트 관련 문의: [GitHub Issues](https://github.com/leejaeyoung-cpu/ECE/issues)

---

**개발 시작일**: 2026-01-06
**목표 완료일**: 2026-02-28 (8주)
**현재 상태**: 🏗️ 설계 단계
