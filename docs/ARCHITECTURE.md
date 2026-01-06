# 📐 시스템 아키텍처 설계

## 1. 전체 시스템 개요

### 1.1 시스템 목표
- 200명 규모 중고등 입시 학원을 위한 통합 LMS 플랫폼
- 학생, 학부모, 강사, 관리자를 위한 역할 기반 접근 제어
- 온라인 강의, 출결, 성적, 과제 관리의 일원화
- 확장 가능하고 유지보수가 용이한 구조

### 1.2 핵심 설계 원칙
- **모듈화**: 각 기능을 독립적인 모듈로 분리
- **확장성**: 학생 수 증가에 대비한 확장 가능한 구조
- **보안**: 역할 기반 접근 제어 및 데이터 암호화
- **사용성**: 직관적인 UI/UX
- **성능**: 빠른 응답 시간과 최적화된 데이터 처리

## 2. 시스템 아키텍처

### 2.1 레이어드 아키텍처 (Layered Architecture)

```
┌─────────────────────────────────────────────────────────────┐
│                      Presentation Layer                       │
│                   (사용자 인터페이스 계층)                      │
│                                                                │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌────────┐ │
│  │   학생     │  │  학부모    │  │   강사     │  │ 관리자 │ │
│  │   UI       │  │   UI       │  │   UI       │  │  UI    │ │
│  └────────────┘  └────────────┘  └────────────┘  └────────┘ │
│                                                                │
│  - Next.js Pages/Components                                   │
│  - React Hooks & Context                                      │
│  - TailwindCSS Styling                                        │
└─────────────────────────────────────────────────────────────┘
                           │
                           ↓ HTTP/HTTPS (RESTful API)
┌─────────────────────────────────────────────────────────────┐
│                       API Gateway Layer                       │
│                       (API 게이트웨이)                         │
│                                                                │
│  - Next.js API Routes                                         │
│  - Request Validation (Zod)                                   │
│  - Authentication Middleware (NextAuth.js)                    │
│  - Rate Limiting                                              │
│  - Error Handling                                             │
└─────────────────────────────────────────────────────────────┘
                           │
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                     Business Logic Layer                      │
│                      (비즈니스 로직 계층)                      │
│                                                                │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐    │
│  │ User     │  │ Course   │  │ Grade    │  │ Attend-  │    │
│  │ Service  │  │ Service  │  │ Service  │  │ ance Svc │    │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘    │
│                                                                │
│  - 비즈니스 규칙 처리                                           │
│  - 데이터 검증 및 변환                                          │
│  - 권한 검증                                                   │
└─────────────────────────────────────────────────────────────┘
                           │
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                      Data Access Layer                        │
│                      (데이터 접근 계층)                        │
│                                                                │
│  - Prisma ORM                                                 │
│  - Repository Pattern                                         │
│  - Query Optimization                                         │
└─────────────────────────────────────────────────────────────┘
                           │
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                        Data Layer                             │
│                       (데이터 계층)                            │
│                                                                │
│  ┌──────────────────┐        ┌──────────────────┐           │
│  │   PostgreSQL     │        │   File Storage   │           │
│  │   (Primary DB)   │        │   (AWS S3/Local) │           │
│  │                  │        │                  │           │
│  │  - Users         │        │  - Videos        │           │
│  │  - Courses       │        │  - Documents     │           │
│  │  - Grades        │        │  - Assignments   │           │
│  │  - Attendance    │        │  - Profiles      │           │
│  └──────────────────┘        └──────────────────┘           │
└─────────────────────────────────────────────────────────────┘
```

### 2.2 컴포넌트 다이어그램

```mermaid
graph TB
    subgraph "클라이언트"
        A[학생 포털]
        B[학부모 포털]
        C[강사 포털]
        D[관리자 포털]
    end
    
    subgraph "API Layer"
        E[인증 API]
        F[회원 API]
        G[강의 API]
        H[성적 API]
        I[출결 API]
        J[과제 API]
    end
    
    subgraph "서비스 Layer"
        K[User Service]
        L[Course Service]
        M[Grade Service]
        N[Attendance Service]
        O[Assignment Service]
    end
    
    subgraph "데이터 Layer"
        P[(PostgreSQL)]
        Q[File Storage]
    end
    
    A --> E
    A --> G
    A --> H
    A --> I
    A --> J
    
    B --> F
    B --> H
    B --> I
    
    C --> G
    C --> H
    C --> I
    C --> J
    
    D --> F
    D --> G
    D --> H
    D --> I
    
    E --> K
    F --> K
    G --> L
    H --> M
    I --> N
    J --> O
    
    K --> P
    L --> P
    M --> P
    N --> P
    O --> P
    O --> Q
    L --> Q
```

## 3. 주요 기능 모듈

### 3.1 인증 및 권한 관리 모듈 (Auth Module)

**기능:**
- 사용자 로그인/로그아웃
- 회원가입
- JWT 토큰 기반 인증
- 역할 기반 접근 제어 (RBAC)
- 세션 관리

**기술:**
- NextAuth.js
- JWT (JSON Web Token)
- bcrypt (비밀번호 해싱)

**역할 정의:**
- `STUDENT`: 학생
- `PARENT`: 학부모
- `TEACHER`: 강사
- `ADMIN`: 관리자

### 3.2 회원 관리 모듈 (User Management)

**기능:**
- 학생 등록/수정/삭제
- 학부모 계정 연동
- 강사 관리
- 프로필 관리
- 학생-학부모 매칭

**주요 엔티티:**
- User (사용자)
- Student (학생)
- Parent (학부모)
- Teacher (강사)

### 3.3 강의 관리 모듈 (Course Management)

**기능:**
- 강의 개설/수정/삭제
- 강의 스케줄 관리
- 수강 신청
- 강의 자료 업로드
- 동영상 강의 관리

**주요 엔티티:**
- Course (강의)
- Enrollment (수강 신청)
- Video (동영상)
- VideoProgress (시청 진도)
- Material (강의 자료)

### 3.4 출결 관리 모듈 (Attendance Management)

**기능:**
- 출석 체크
- 결석/지각/조퇴 처리
- 출결 통계
- 출결 알림

**주요 엔티티:**
- Attendance (출결)
- AttendanceStatus (출석 상태: PRESENT, ABSENT, LATE, EXCUSED)

### 3.5 성적 관리 모듈 (Grade Management)

**기능:**
- 시험 성적 입력
- 과목별 성적 관리
- 성적 분석 및 통계
- 성적표 생성

**주요 엔티티:**
- Exam (시험)
- Grade (성적)
- Subject (과목)

### 3.6 과제 관리 모듈 (Assignment Management)

**기능:**
- 과제 출제
- 과제 제출
- 과제 채점
- 피드백 제공

**주요 엔티티:**
- Assignment (과제)
- Submission (제출)
- Feedback (피드백)

### 3.7 게시판 모듈 (Board Management)

**기능:**
- 공지사항
- 1:1 문의
- FAQ

**주요 엔티티:**
- Announcement (공지사항)
- Inquiry (문의)

### 3.8 관리자 대시보드 (Admin Dashboard)

**기능:**
- 통합 통계 대시보드
- 실시간 모니터링
- 보고서 생성
- 시스템 설정

**통계 항목:**
- 전체 학생 수
- 강의별 수강생 수
- 출석률
- 평균 성적
- 과제 제출률

## 4. 데이터 플로우

### 4.1 학생 강의 수강 플로우

```mermaid
sequenceDiagram
    participant S as 학생
    participant UI as Frontend
    participant API as API Layer
    participant SVC as Course Service
    participant DB as Database
    
    S->>UI: 수강 신청 클릭
    UI->>API: POST /api/enrollments
    API->>API: 인증 토큰 검증
    API->>SVC: enrollInCourse(userId, courseId)
    SVC->>DB: 수강 가능 여부 확인
    DB-->>SVC: 정원, 선수과목 등
    SVC->>DB: 수강 신청 생성
    DB-->>SVC: Enrollment 생성 완료
    SVC-->>API: 성공 응답
    API-->>UI: 200 OK
    UI-->>S: 수강 신청 완료 메시지
```

### 4.2 강사 성적 입력 플로우

```mermaid
sequenceDiagram
    participant T as 강사
    participant UI as Frontend
    participant API as API Layer
    participant SVC as Grade Service
    participant DB as Database
    
    T->>UI: 성적 입력 폼 작성
    UI->>API: POST /api/grades
    API->>API: 강사 권한 확인
    API->>SVC: createGrade(examId, studentId, score)
    SVC->>DB: 성적 저장
    DB-->>SVC: Grade 생성 완료
    SVC->>SVC: 통계 업데이트 (평균, 등수 등)
    SVC-->>API: 성공 응답
    API-->>UI: 200 OK
    UI-->>T: 성적 입력 완료
```

### 4.3 출석 체크 플로우

```mermaid
sequenceDiagram
    participant T as 강사
    participant UI as Frontend
    participant API as API Layer
    participant SVC as Attendance Service
    participant DB as Database
    
    T->>UI: 출석 체크 화면 오픈
    UI->>API: GET /api/attendance/:courseId
    API->>SVC: getAttendanceList(courseId, date)
    SVC->>DB: 수강생 목록 조회
    DB-->>SVC: Students in course
    SVC-->>API: 학생 목록 + 출석 상태
    API-->>UI: 200 OK
    UI-->>T: 출석 체크 화면 표시
    
    T->>UI: 출석 상태 변경 (출석/결석/지각)
    UI->>API: POST /api/attendance
    API->>SVC: markAttendance(studentId, courseId, status)
    SVC->>DB: 출석 기록 저장
    DB-->>SVC: Attendance 저장 완료
    SVC-->>API: 성공 응답
    API-->>UI: 200 OK
    UI-->>T: 출석 체크 완료
```

## 5. 보안 설계

### 5.1 인증 및 인가

**인증 (Authentication):**
- JWT 기반 토큰 인증
- 세션 타임아웃: 2시간
- Refresh Token으로 자동 갱신

**인가 (Authorization):**
- 역할 기반 접근 제어 (RBAC)
- API 엔드포인트별 권한 검증
- 리소스 소유권 확인

### 5.2 데이터 보안

- **비밀번호**: bcrypt 해싱 (salt rounds: 10)
- **개인정보**: 암호화 저장 (AES-256)
- **HTTPS**: 모든 통신 암호화
- **SQL Injection 방지**: Prisma ORM 사용
- **XSS 방지**: Input sanitization

### 5.3 API 보안

- Rate Limiting: 1분당 60 요청
- CORS 설정
- Input Validation (Zod)
- Error Handling (민감 정보 노출 방지)

## 6. 성능 최적화

### 6.1 프론트엔드 최적화

- **Code Splitting**: 라우트별 번들 분리
- **Lazy Loading**: 이미지, 컴포넌트 지연 로딩
- **Caching**: React Query로 서버 상태 캐싱
- **Memoization**: React.memo, useMemo 활용

### 6.2 백엔드 최적화

- **데이터베이스 인덱싱**: 자주 조회되는 컬럼
- **Query Optimization**: N+1 문제 해결
- **Connection Pooling**: 데이터베이스 연결 풀
- **Pagination**: 대량 데이터 페이지네이션

### 6.3 동영상 최적화

- **CDN 사용**: CloudFront 또는 YouTube
- **적응형 스트리밍**: HLS 또는 DASH
- **썸네일 생성**: 자동 썸네일 생성

## 7. 확장성 설계

### 7.1 수평 확장 (Horizontal Scaling)

- Stateless API 설계
- Load Balancer 사용 준비
- 세션 저장소 외부화 (Redis)

### 7.2 수직 확장 (Vertical Scaling)

- 데이터베이스 성능 모니터링
- 필요시 인스턴스 업그레이드

### 7.3 마이크로서비스 전환 준비

- 모듈별 독립성 유지
- API Gateway 패턴 적용
- 향후 서비스 분리 가능 구조

## 8. 모니터링 및 로깅

### 8.1 로깅

- **애플리케이션 로그**: Winston 또는 Pino
- **API 요청 로그**: Morgan
- **에러 로그**: Sentry

### 8.2 모니터링

- **성능 모니터링**: Vercel Analytics
- **에러 추적**: Sentry
- **데이터베이스 모니터링**: Prisma Studio

## 9. 배포 아키텍처

```
┌──────────────────────────────────────────────┐
│              사용자 (Client)                  │
└──────────────────────────────────────────────┘
                    │
                    ↓ HTTPS
┌──────────────────────────────────────────────┐
│           CDN (Vercel Edge Network)          │
│          - 정적 파일 캐싱                      │
│          - 글로벌 배포                         │
└──────────────────────────────────────────────┘
                    │
                    ↓
┌──────────────────────────────────────────────┐
│        Frontend (Next.js on Vercel)          │
│          - SSR/SSG                           │
│          - API Routes                        │
└──────────────────────────────────────────────┘
                    │
                    ↓
┌──────────────────────────────────────────────┐
│      Database (PostgreSQL on Railway)        │
│          - 자동 백업                          │
│          - SSL 연결                           │
└──────────────────────────────────────────────┘
```

## 10. 백업 및 복구

### 10.1 데이터베이스 백업

- **빈도**: 매일 자동 백업
- **보관 기간**: 30일
- **백업 방식**: Full Backup + Incremental

### 10.2 파일 백업

- **동영상/자료**: S3 버전 관리
- **정기 백업**: 주 1회

## 11. 개발 환경

```
Development → Staging → Production

[Local Dev]       [Staging]         [Production]
- localhost       - staging.xxx     - www.xxx
- SQLite/         - PostgreSQL      - PostgreSQL
  PostgreSQL      - Vercel Preview  - Vercel
- Hot Reload      - Test Data       - Real Data
```

## 12. 기술 스택 선택 이유

### Next.js
- ✅ SSR/SSG로 SEO 최적화
- ✅ API Routes로 백엔드 통합
- ✅ 파일 기반 라우팅
- ✅ 이미지 최적화 내장

### PostgreSQL
- ✅ 관계형 데이터에 적합
- ✅ ACID 트랜잭션 보장
- ✅ 풍부한 데이터 타입
- ✅ JSON 지원

### Prisma
- ✅ 타입 안전성
- ✅ 직관적인 쿼리 API
- ✅ 마이그레이션 관리
- ✅ Prisma Studio

### TailwindCSS
- ✅ 빠른 개발 속도
- ✅ 일관된 디자인
- ✅ 작은 번들 사이즈
- ✅ 반응형 디자인 용이

---

**문서 버전**: 1.0
**최종 수정**: 2026-01-06
**작성자**: Development Team
