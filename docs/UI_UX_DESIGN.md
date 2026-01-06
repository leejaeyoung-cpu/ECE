# 🎨 UI/UX 디자인 가이드

## 1. 디자인 철학

### 1.1 핵심 원칙

**전문성 (Professional)**
- 교육기관다운 신뢰감 있는 디자인
- 깔끔하고 정돈된 레이아웃
- 일관된 색상 체계

**직관성 (Intuitive)**
- 명확한 정보 구조
- 쉬운 네비게이션
- 사용자 친화적 인터페이스

**효율성 (Efficient)**
- 빠른 작업 플로우
- 최소한의 클릭으로 목표 달성
- 모바일 최적화

**현대성 (Modern)**
- 트렌디한 UI 요소
- 부드러운 애니메이션
- 반응형 디자인

## 2. 색상 체계 (Color Palette)

### 2.1 Primary Colors

```css
/* 메인 색상 - 신뢰감 있는 블루 */
--primary-50: #eff6ff;
--primary-100: #dbeafe;
--primary-200: #bfdbfe;
--primary-300: #93c5fd;
--primary-400: #60a5fa;
--primary-500: #3b82f6;  /* 주 색상 */
--primary-600: #2563eb;
--primary-700: #1d4ed8;
--primary-800: #1e40af;
--primary-900: #1e3a8a;
```

### 2.2 Secondary Colors

```css
/* 보조 색상 - 활력 있는 그린 (성공, 출석 등) */
--secondary-50: #f0fdf4;
--secondary-100: #dcfce7;
--secondary-200: #bbf7d0;
--secondary-300: #86efac;
--secondary-400: #4ade80;
--secondary-500: #22c55e;  /* 주 색상 */
--secondary-600: #16a34a;
--secondary-700: #15803d;
--secondary-800: #166534;
--secondary-900: #14532d;
```

### 2.3 Accent Colors

```css
/* 강조 색상 */
--accent-warning: #f59e0b;   /* 경고 (지각, 마감 임박 등) */
--accent-danger: #ef4444;    /* 위험 (결석, 마감 초과 등) */
--accent-info: #0ea5e9;      /* 정보 */
--accent-purple: #8b5cf6;    /* 특별 (과제, 시험 등) */
```

### 2.4 Neutral Colors

```css
/* 중립 색상 - 텍스트 및 배경 */
--gray-50: #f9fafb;
--gray-100: #f3f4f6;
--gray-200: #e5e7eb;
--gray-300: #d1d5db;
--gray-400: #9ca3af;
--gray-500: #6b7280;
--gray-600: #4b5563;
--gray-700: #374151;
--gray-800: #1f2937;
--gray-900: #111827;
```

## 3. 타이포그래피 (Typography)

### 3.1 폰트 패밀리

```css
/* Primary Font - 본문 */
font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, system-ui, sans-serif;

/* Secondary Font - 제목 (선택사항) */
font-family: 'Noto Sans KR', sans-serif;

/* Monospace - 코드 */
font-family: 'Fira Code', 'Consolas', monospace;
```

### 3.2 폰트 크기

```css
/* Heading */
--text-xs: 0.75rem;      /* 12px */
--text-sm: 0.875rem;     /* 14px */
--text-base: 1rem;       /* 16px */
--text-lg: 1.125rem;     /* 18px */
--text-xl: 1.25rem;      /* 20px */
--text-2xl: 1.5rem;      /* 24px */
--text-3xl: 1.875rem;    /* 30px */
--text-4xl: 2.25rem;     /* 36px */
--text-5xl: 3rem;        /* 48px */
```

### 3.3 폰트 굵기

```css
--font-light: 300;
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
--font-extrabold: 800;
```

## 4. 스페이싱 (Spacing)

```css
--spacing-1: 0.25rem;   /* 4px */
--spacing-2: 0.5rem;    /* 8px */
--spacing-3: 0.75rem;   /* 12px */
--spacing-4: 1rem;      /* 16px */
--spacing-5: 1.25rem;   /* 20px */
--spacing-6: 1.5rem;    /* 24px */
--spacing-8: 2rem;      /* 32px */
--spacing-10: 2.5rem;   /* 40px */
--spacing-12: 3rem;     /* 48px */
--spacing-16: 4rem;     /* 64px */
```

## 5. 레이아웃 구성

### 5.1 전체 레이아웃

```
┌────────────────────────────────────────────────┐
│  Header (고정, 높이: 64px)                      │
├────────┬───────────────────────────────────────┤
│        │                                        │
│ Side   │   Main Content                        │
│ bar    │   (패딩: 24px)                         │
│ (240px)│                                        │
│        │                                        │
│        │                                        │
└────────┴───────────────────────────────────────┘
```

### 5.2 Header

**구성 요소**:
- 로고 (좌측)
- 네비게이션 메뉴 (중앙)
- 알림 아이콘
- 프로필 드롭다운 (우측)

**높이**: 64px
**배경색**: 흰색 (`bg-white`)
**그림자**: `shadow-sm`

### 5.3 Sidebar

**구성 요소**:
- 사용자 정보 카드
- 메뉴 목록
- 하단: 설정/로그아웃

**너비**: 240px (데스크톱), 숨김/햄버거 (모바일)
**배경색**: `bg-gray-50`

### 5.4 Main Content

**최대 너비**: 1280px
**패딩**: 24px
**배경색**: `bg-gray-100`

## 6. 컴포넌트 디자인

### 6.1 버튼 (Button)

**Primary Button**:
```css
background: var(--primary-600);
color: white;
padding: 10px 20px;
border-radius: 8px;
font-weight: 500;
transition: all 0.2s;

hover:
  background: var(--primary-700);
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
```

**Secondary Button**:
```css
background: white;
color: var(--primary-600);
border: 1px solid var(--gray-300);
padding: 10px 20px;
border-radius: 8px;

hover:
  border-color: var(--primary-600);
  background: var(--primary-50);
```

**Sizes**:
- Small: `py-1.5 px-3 text-sm`
- Medium: `py-2.5 px-5 text-base` (기본)
- Large: `py-3 px-6 text-lg`

### 6.2 카드 (Card)

```css
background: white;
border-radius: 12px;
padding: 24px;
box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
transition: box-shadow 0.2s;

hover:
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
```

### 6.3 입력 필드 (Input)

```css
border: 1px solid var(--gray-300);
border-radius: 8px;
padding: 10px 12px;
font-size: 14px;
transition: all 0.2s;

focus:
  border-color: var(--primary-500);
  outline: 2px solid var(--primary-100);
  outline-offset: -1px;
```

### 6.4 뱃지 (Badge)

**Status Badges**:
```css
/* 출석 */
.badge-present {
  background: var(--secondary-100);
  color: var(--secondary-700);
  padding: 4px 12px;
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 600;
}

/* 결석 */
.badge-absent {
  background: var(--accent-danger);
  color: white;
}

/* 지각 */
.badge-late {
  background: var(--accent-warning);
  color: white;
}
```

## 7. 아이콘

**라이브러리**: [Lucide Icons](https://lucide.dev/)

**사이즈**:
- Small: 16px
- Medium: 20px (기본)
- Large: 24px

**주요 아이콘**:
- 📚 강의: `BookOpen`
- 📝 과제: `FileText`
- 📊 성적: `BarChart3`
- 📅 출결: `CalendarCheck`
- 🎥 동영상: `Play`
- 👤 프로필: `User`
- ⚙️ 설정: `Settings`
- 🔔 알림: `Bell`
- 🏠 홈: `Home`

## 8. 페이지별 디자인

### 8.1 대시보드

**구성**:
1. **환영 헤더**
   - 인사 메시지
   - 간단한 통계 (수강 강의, 출석률 등)

2. **Stats Cards** (4개)
   - 아이콘 + 숫자 + 레이블
   - Grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-4`

3. **최근 활동** (2-column)
   - 좌측: 수강 중인 강의
   - 우측: 최근 공지사항

4. **차트** (선택)
   - 출석률 추이
   - 성적 변화

### 8.2 강의 목록

**레이아웃**: Card Grid
```css
grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
```

**Course Card**:
- 썸네일 이미지 (16:9)
- 과목 뱃지
- 강의명 (h3)
- 강사명
- 수강 정보 (정원, 기간)
- 상태 표시 (진행 중/종료)
- 액션 버튼 (수강 신청/강의실 입장)

### 8.3 강의 상세

**탭 구조**:
- 개요
- 강의 영상
- 과제
- 성적
- 공지사항

**영상 목록**:
- 리스트 형태
- 재생 아이콘 + 제목
- 진도율 바
- 시청 완료 체크

### 8.4 출결 관리 (강사용)

**테이블 형태**:
- 좌측: 학생 목록
- 상단: 날짜
- 셀: 출석 상태 선택 (드롭다운 또는 버튼)

**색상 코딩**:
- 출석: 초록
- 결석: 빨강
- 지각: 주황
- 공결: 파랑

## 9. 반응형 디자인

### 9.1 Breakpoints

```css
/* Mobile */
sm: 640px

/* Tablet */
md: 768px

/* Desktop */
lg: 1024px

/* Large Desktop */
xl: 1280px

/* Extra Large */
2xl: 1536px
```

### 9.2 모바일 최적화

**모바일에서**:
- Sidebar: 햄버거 메뉴
- Card Grid: 1열
- 테이블: 스크롤 가능 또는 카드로 변환
- 폰트 크기: 더 크게
- 터치 타겟: 최소 44x44px

## 10. 애니메이션

### 10.1 Transitions

```css
/* 기본 */
transition: all 0.2s ease-in-out;

/* 호버 효과 */
.card:hover {
  transform: translateY(-2px);
}

/* 페이드 인 */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
```

### 10.2 로딩 상태

**Skeleton Loader**:
- 카드 로딩 시
- 테이블 로딩 시
- 애니메이션: `animate-pulse`

**Spinner**:
- 버튼 클릭 시
- 데이터 제출 시

## 11. 접근성 (Accessibility)

### 11.1 기본 원칙

- **색상 대비**: WCAG AA 기준 (4.5:1 이상)
- **키보드 네비게이션**: 모든 기능 키보드로 접근 가능
- **스크린 리더**: `aria-label`, `alt` 텍스트 제공
- **포커스 표시**: 명확한 포커스 링

### 11.2 구현

```html
<!-- 버튼 -->
<button aria-label="수강 신청">수강 신청</button>

<!-- 이미지 -->
<img src="..." alt="강의 썸네일" />

<!-- 링크 -->
<a href="..." aria-label="강의 상세 보기">...</a>
```

## 12. 다크 모드 (선택사항)

```css
/* 라이트 모드 (기본) */
:root {
  --bg-primary: white;
  --bg-secondary: #f9fafb;
  --text-primary: #111827;
}

/* 다크 모드 */
@media (prefers-color-scheme: dark) {
  :root {
    --bg-primary: #1f2937;
    --bg-secondary: #111827;
    --text-primary: #f9fafb;
  }
}
```

---

## 13. 참고 디자인

**영감을 받을 플랫폼**:
- [Vercel Dashboard](https://vercel.com)
- [Linear](https://linear.app)
- [Notion](https://notion.so)
- [Google Classroom](https://classroom.google.com)
- [Canvas LMS](https://www.instructure.com/canvas)

---

**문서 버전**: 1.0
**최종 수정**: 2026-01-06
**디자이너**: Development Team
