# 🗄️ 데이터베이스 스키마 설계

## 1. ERD (Entity Relationship Diagram)

```mermaid
erDiagram
    User ||--o{ Student : "is"
    User ||--o{ Teacher : "is"
    User ||--o{ Parent : "is"
    Student }o--|| Parent : "has parent"
    Student ||--o{ Enrollment : "enrolls in"
    Student ||--o{ Attendance : "has"
    Student ||--o{ Grade : "receives"
    Student ||--o{ Submission : "submits"
    Student ||--o{ VideoProgress : "watches"
    Teacher ||--o{ Course : "teaches"
    Course ||--o{ Enrollment : "has"
    Course ||--o{ Attendance : "tracks"
    Course ||--o{ Video : "contains"
    Course ||--o{ Assignment : "has"
    Course ||--o{ Exam : "has"
    Assignment ||--o{ Submission : "receives"
    Exam ||--o{ Grade : "has"
    Video ||--o{ VideoProgress : "tracks"
    Course ||--o{ Announcement : "has"
    
    User {
        string id PK
        string email UK
        string password
        string name
        enum role
        datetime createdAt
        datetime updatedAt
    }
    
    Student {
        string id PK
        string userId FK
        string studentNumber UK
        string grade
        string phone
        string parentId FK
        datetime createdAt
    }
    
    Parent {
        string id PK
        string userId FK
        string phone
        string relation
    }
    
    Teacher {
        string id PK
        string userId FK
        string subject
        string phone
        text bio
    }
    
    Course {
        string id PK
        string title
        text description
        string teacherId FK
        string subject
        string grade
        int capacity
        datetime startDate
        datetime endDate
        enum status
        datetime createdAt
    }
    
    Enrollment {
        string id PK
        string studentId FK
        string courseId FK
        datetime enrolledAt
        enum status
    }
    
    Video {
        string id PK
        string courseId FK
        string title
        text description
        string url
        int duration
        int order
        datetime createdAt
    }
    
    VideoProgress {
        string id PK
        string studentId FK
        string videoId FK
        int watchedSeconds
        boolean completed
        datetime lastWatchedAt
    }
    
    Assignment {
        string id PK
        string courseId FK
        string title
        text description
        datetime dueDate
        int maxScore
        datetime createdAt
    }
    
    Submission {
        string id PK
        string assignmentId FK
        string studentId FK
        text content
        string fileUrl
        int score
        text feedback
        datetime submittedAt
        datetime gradedAt
    }
    
    Attendance {
        string id PK
        string studentId FK
        string courseId FK
        date date
        enum status
        text note
        datetime createdAt
    }
    
    Exam {
        string id PK
        string courseId FK
        string title
        date examDate
        int maxScore
        datetime createdAt
    }
    
    Grade {
        string id PK
        string examId FK
        string studentId FK
        int score
        int rank
        datetime createdAt
    }
    
    Announcement {
        string id PK
        string courseId FK
        string authorId FK
        string title
        text content
        boolean isPinned
        datetime createdAt
    }
```

## 2. Prisma 스키마 정의

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ============================================
// 사용자 관련 테이블
// ============================================

enum UserRole {
  STUDENT
  PARENT
  TEACHER
  ADMIN
}

model User {
  id        String   @id @default(cuid())
  email     String   @unique
  password  String   // bcrypt hashed
  name      String
  role      UserRole
  avatar    String?
  isActive  Boolean  @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  // Relations
  student       Student?
  parent        Parent?
  teacher       Teacher?
  announcements Announcement[]
  inquiries     Inquiry[]

  @@index([email])
  @@index([role])
  @@map("users")
}

model Student {
  id            String   @id @default(cuid())
  userId        String   @unique
  studentNumber String   @unique // 학번
  grade         String   // 학년 (중1, 중2, 중3, 고1, 고2, 고3)
  phone         String?
  address       String?
  parentId      String?
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt

  // Relations
  user            User             @relation(fields: [userId], references: [id], onDelete: Cascade)
  parent          Parent?          @relation(fields: [parentId], references: [id])
  enrollments     Enrollment[]
  attendances     Attendance[]
  grades          Grade[]
  submissions     Submission[]
  videoProgresses VideoProgress[]

  @@index([studentNumber])
  @@index([grade])
  @@index([parentId])
  @@map("students")
}

model Parent {
  id        String   @id @default(cuid())
  userId    String   @unique
  phone     String
  relation  String   // 관계 (부, 모, 기타)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  // Relations
  user     User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  children Student[]

  @@map("parents")
}

model Teacher {
  id        String   @id @default(cuid())
  userId    String   @unique
  subject   String   // 담당 과목
  phone     String?
  bio       String?  @db.Text
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  // Relations
  user    User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  courses Course[]

  @@index([subject])
  @@map("teachers")
}

// ============================================
// 강의 관련 테이블
// ============================================

enum CourseStatus {
  PLANNED    // 개설 예정
  OPEN       // 수강 신청 중
  IN_PROGRESS // 진행 중
  COMPLETED  // 종료
  CANCELLED  // 취소
}

model Course {
  id          String       @id @default(cuid())
  title       String
  description String?      @db.Text
  teacherId   String
  subject     String       // 과목 (수학, 영어, 국어 등)
  grade       String       // 대상 학년
  capacity    Int          @default(20) // 정원
  startDate   DateTime
  endDate     DateTime
  schedule    String?      // 수업 시간 (JSON: [{day: 'MON', time: '18:00-20:00'}])
  status      CourseStatus @default(PLANNED)
  thumbnailUrl String?
  createdAt   DateTime     @default(now())
  updatedAt   DateTime     @updatedAt

  // Relations
  teacher       Teacher        @relation(fields: [teacherId], references: [id])
  enrollments   Enrollment[]
  videos        Video[]
  assignments   Assignment[]
  exams         Exam[]
  attendances   Attendance[]
  announcements Announcement[]

  @@index([teacherId])
  @@index([subject])
  @@index([grade])
  @@index([status])
  @@map("courses")
}

enum EnrollmentStatus {
  PENDING   // 대기
  APPROVED  // 승인
  REJECTED  // 거부
  CANCELLED // 취소
}

model Enrollment {
  id         String           @id @default(cuid())
  studentId  String
  courseId   String
  status     EnrollmentStatus @default(PENDING)
  enrolledAt DateTime         @default(now())
  approvedAt DateTime?
  cancelledAt DateTime?

  // Relations
  student Student @relation(fields: [studentId], references: [id], onDelete: Cascade)
  course  Course  @relation(fields: [courseId], references: [id], onDelete: Cascade)

  @@unique([studentId, courseId])
  @@index([studentId])
  @@index([courseId])
  @@index([status])
  @@map("enrollments")
}

// ============================================
// 동영상 강의 관련 테이블
// ============================================

model Video {
  id          String   @id @default(cuid())
  courseId    String
  title       String
  description String?  @db.Text
  url         String   // YouTube URL or S3 URL
  duration    Int      // 영상 길이 (초)
  order       Int      // 순서
  thumbnailUrl String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  // Relations
  course      Course          @relation(fields: [courseId], references: [id], onDelete: Cascade)
  progresses  VideoProgress[]

  @@index([courseId])
  @@index([order])
  @@map("videos")
}

model VideoProgress {
  id              String   @id @default(cuid())
  studentId       String
  videoId         String
  watchedSeconds  Int      @default(0) // 시청한 시간 (초)
  completed       Boolean  @default(false)
  lastWatchedAt   DateTime @updatedAt

  // Relations
  student Student @relation(fields: [studentId], references: [id], onDelete: Cascade)
  video   Video   @relation(fields: [videoId], references: [id], onDelete: Cascade)

  @@unique([studentId, videoId])
  @@index([studentId])
  @@index([videoId])
  @@map("video_progresses")
}

// ============================================
// 과제 관련 테이블
// ============================================

model Assignment {
  id          String   @id @default(cuid())
  courseId    String
  title       String
  description String?  @db.Text
  dueDate     DateTime
  maxScore    Int      @default(100)
  fileUrl     String?  // 과제 파일 (PDF 등)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  // Relations
  course      Course       @relation(fields: [courseId], references: [id], onDelete: Cascade)
  submissions Submission[]

  @@index([courseId])
  @@index([dueDate])
  @@map("assignments")
}

model Submission {
  id           String    @id @default(cuid())
  assignmentId String
  studentId    String
  content      String?   @db.Text
  fileUrl      String?   // 제출 파일 URL
  score        Int?
  feedback     String?   @db.Text
  submittedAt  DateTime  @default(now())
  gradedAt     DateTime?

  // Relations
  assignment Assignment @relation(fields: [assignmentId], references: [id], onDelete: Cascade)
  student    Student    @relation(fields: [studentId], references: [id], onDelete: Cascade)

  @@unique([assignmentId, studentId])
  @@index([assignmentId])
  @@index([studentId])
  @@map("submissions")
}

// ============================================
// 출결 관련 테이블
// ============================================

enum AttendanceStatus {
  PRESENT // 출석
  ABSENT  // 결석
  LATE    // 지각
  EXCUSED // 공결
}

model Attendance {
  id        String           @id @default(cuid())
  studentId String
  courseId  String
  date      DateTime         @db.Date
  status    AttendanceStatus
  note      String?          @db.Text
  createdAt DateTime         @default(now())
  updatedAt DateTime         @updatedAt

  // Relations
  student Student @relation(fields: [studentId], references: [id], onDelete: Cascade)
  course  Course  @relation(fields: [courseId], references: [id], onDelete: Cascade)

  @@unique([studentId, courseId, date])
  @@index([studentId])
  @@index([courseId])
  @@index([date])
  @@map("attendances")
}

// ============================================
// 성적 관련 테이블
// ============================================

model Exam {
  id        String   @id @default(cuid())
  courseId  String
  title     String
  examDate  DateTime @db.Date
  maxScore  Int      @default(100)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  // Relations
  course Course  @relation(fields: [courseId], references: [id], onDelete: Cascade)
  grades Grade[]

  @@index([courseId])
  @@index([examDate])
  @@map("exams")
}

model Grade {
  id        String   @id @default(cuid())
  examId    String
  studentId String
  score     Int
  rank      Int?     // 등수
  feedback  String?  @db.Text
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  // Relations
  exam    Exam    @relation(fields: [examId], references: [id], onDelete: Cascade)
  student Student @relation(fields: [studentId], references: [id], onDelete: Cascade)

  @@unique([examId, studentId])
  @@index([examId])
  @@index([studentId])
  @@map("grades")
}

// ============================================
// 게시판 관련 테이블
// ============================================

model Announcement {
  id        String   @id @default(cuid())
  courseId  String?  // null이면 전체 공지
  authorId  String
  title     String
  content   String   @db.Text
  isPinned  Boolean  @default(false)
  viewCount Int      @default(0)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  // Relations
  course Course? @relation(fields: [courseId], references: [id], onDelete: Cascade)
  author User    @relation(fields: [authorId], references: [id])

  @@index([courseId])
  @@index([authorId])
  @@index([isPinned])
  @@index([createdAt])
  @@map("announcements")
}

enum InquiryStatus {
  PENDING   // 대기
  ANSWERED  // 답변 완료
  CLOSED    // 종료
}

model Inquiry {
  id        String        @id @default(cuid())
  userId    String
  title     String
  content   String        @db.Text
  answer    String?       @db.Text
  status    InquiryStatus @default(PENDING)
  answeredAt DateTime?
  createdAt DateTime      @default(now())
  updatedAt DateTime      @updatedAt

  // Relations
  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
  @@index([status])
  @@map("inquiries")
}

// ============================================
// 결제 관련 테이블 (오프라인 결제)
// ============================================

enum PaymentStatus {
  PENDING   // 대기
  COMPLETED // 완료
  CANCELLED // 취소
  REFUNDED  // 환불
}

model Payment {
  id              String        @id @default(cuid())
  studentId       String
  courseId        String
  amount          Int
  paymentMethod   String        // 현금, 카드, 계좌이체
  status          PaymentStatus @default(PENDING)
  paidAt          DateTime?
  confirmedBy     String?       // 확인한 관리자 ID
  note            String?       @db.Text
  createdAt       DateTime      @default(now())
  updatedAt       DateTime      @updatedAt

  @@index([studentId])
  @@index([courseId])
  @@index([status])
  @@map("payments")
}
```

## 3. 인덱스 전략

### 3.1 주요 쿼리 최적화

**자주 조회되는 쿼리:**
1. 학생의 수강 강의 목록
2. 강의별 수강생 목록
3. 출결 통계
4. 성적 조회

**인덱스 설정:**
- `users.email`: 로그인 시 빠른 조회
- `students.studentNumber`: 학번으로 검색
- `enrollments (studentId, courseId)`: 수강 관계 조회
- `attendance (studentId, date)`: 출결 조회
- `grades (studentId, examId)`: 성적 조회

### 3.2 복합 인덱스

```sql
-- 출결 통계 조회 최적화
CREATE INDEX idx_attendance_student_date ON attendances(studentId, date);

-- 강의별 수강생 조회 최적화
CREATE INDEX idx_enrollment_course_status ON enrollments(courseId, status);

-- 성적 통계 조회 최적화
CREATE INDEX idx_grade_exam_student ON grades(examId, studentId);
```

## 4. 데이터 타입 선택 이유

### 4.1 ID 필드
- **Type**: `String (cuid)`
- **이유**: 
  - UUID보다 짧고 읽기 쉬움
  - URL-safe
  - 정렬 가능

### 4.2 날짜/시간
- **createdAt, updatedAt**: `DateTime`
- **date (출결)**: `Date` (시간 정보 불필요)
- **자동 타임스탬프**: Prisma의 `@default(now())`, `@updatedAt` 활용

### 4.3 텍스트 필드
- **짧은 텍스트 (title, name)**: `String`
- **긴 텍스트 (description, content)**: `Text (@db.Text)`

## 5. 관계 설정

### 5.1 1:1 관계
- `User` ↔ `Student`: 한 사용자는 하나의 학생 정보를 가짐
- `User` ↔ `Teacher`: 한 사용자는 하나의 강사 정보를 가짐
- `User` ↔ `Parent`: 한 사용자는 하나의 학부모 정보를 가짐

### 5.2 1:N 관계
- `Teacher` → `Course`: 한 강사는 여러 강의를 담당
- `Course` → `Enrollment`: 한 강의는 여러 수강 신청을 받음
- `Student` → `Attendance`: 한 학생은 여러 출결 기록을 가짐

### 5.3 N:M 관계
- `Student` ↔ `Course`: `Enrollment` 테이블로 중개
  - 학생은 여러 강의를 수강
  - 강의는 여러 학생을 포함

## 6. Cascade 정책

### 6.1 삭제 정책 (onDelete)

```prisma
// User 삭제 시 관련 데이터도 모두 삭제
User → Student: CASCADE
User → Teacher: CASCADE
User → Parent: CASCADE

// Course 삭제 시 관련 데이터도 모두 삭제
Course → Enrollment: CASCADE
Course → Video: CASCADE
Course → Assignment: CASCADE
Course → Attendance: CASCADE

// Student 삭제 시 관련 데이터도 모두 삭제
Student → Enrollment: CASCADE
Student → Attendance: CASCADE
Student → Grade: CASCADE
Student → Submission: CASCADE
```

## 7. 샘플 데이터

### 7.1 시드 데이터 (prisma/seed.ts)

```typescript
import { PrismaClient, UserRole } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // 관리자 생성
  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@academy.com',
      password: await bcrypt.hash('admin123', 10),
      name: '관리자',
      role: 'ADMIN',
    },
  });

  // 강사 생성
  const teacherUser = await prisma.user.create({
    data: {
      email: 'teacher1@academy.com',
      password: await bcrypt.hash('teacher123', 10),
      name: '김선생',
      role: 'TEACHER',
      teacher: {
        create: {
          subject: '수학',
          phone: '010-1234-5678',
          bio: '서울대 수학과 졸업, 10년 경력',
        },
      },
    },
    include: { teacher: true },
  });

  // 학생 및 학부모 생성
  const parentUser = await prisma.user.create({
    data: {
      email: 'parent1@academy.com',
      password: await bcrypt.hash('parent123', 10),
      name: '김학부모',
      role: 'PARENT',
      parent: {
        create: {
          phone: '010-9999-9999',
          relation: '모',
        },
      },
    },
    include: { parent: true },
  });

  const studentUser = await prisma.user.create({
    data: {
      email: 'student1@academy.com',
      password: await bcrypt.hash('student123', 10),
      name: '김학생',
      role: 'STUDENT',
      student: {
        create: {
          studentNumber: '2026001',
          grade: '고1',
          phone: '010-1111-1111',
          parentId: parentUser.parent!.id,
        },
      },
    },
  });

  // 강의 생성
  const course = await prisma.course.create({
    data: {
      title: '고1 수학 정규반',
      description: '수학(상) 전 범위',
      teacherId: teacherUser.teacher!.id,
      subject: '수학',
      grade: '고1',
      capacity: 20,
      startDate: new Date('2026-03-01'),
      endDate: new Date('2026-08-31'),
      status: 'OPEN',
    },
  });

  console.log('✅ 시드 데이터 생성 완료');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
```

## 8. 데이터베이스 마이그레이션

### 8.1 초기 마이그레이션

```bash
# 1. Prisma 클라이언트 생성
npx prisma generate

# 2. 마이그레이션 생성 및 적용
npx prisma migrate dev --name init

# 3. 시드 데이터 생성
npx prisma db seed
```

### 8.2 스키마 변경 시

```bash
# 1. schema.prisma 수정

# 2. 마이그레이션 생성
npx prisma migrate dev --name add_new_field

# 3. Prisma 클라이언트 재생성
npx prisma generate
```

## 9. 쿼리 예시

### 9.1 학생의 수강 강의 조회

```typescript
const enrollments = await prisma.enrollment.findMany({
  where: {
    studentId: 'student_id',
    status: 'APPROVED',
  },
  include: {
    course: {
      include: {
        teacher: {
          include: {
            user: true,
          },
        },
      },
    },
  },
});
```

### 9.2 강의별 출석률 계산

```typescript
const attendanceStats = await prisma.attendance.groupBy({
  by: ['courseId', 'status'],
  where: {
    date: {
      gte: new Date('2026-01-01'),
      lte: new Date('2026-01-31'),
    },
  },
  _count: {
    status: true,
  },
});
```

### 9.3 학생 성적 통계

```typescript
const gradeStats = await prisma.grade.aggregate({
  where: {
    studentId: 'student_id',
  },
  _avg: {
    score: true,
  },
  _max: {
    score: true,
  },
  _min: {
    score: true,
  },
});
```

## 10. 성능 고려사항

### 10.1 N+1 문제 해결

```typescript
// ❌ 나쁜 예: N+1 쿼리
const courses = await prisma.course.findMany();
for (const course of courses) {
  const teacher = await prisma.teacher.findUnique({
    where: { id: course.teacherId },
  });
}

// ✅ 좋은 예: include 사용
const courses = await prisma.course.findMany({
  include: {
    teacher: {
      include: {
        user: true,
      },
    },
  },
});
```

### 10.2 페이지네이션

```typescript
const page = 1;
const pageSize = 20;

const [students, total] = await Promise.all([
  prisma.student.findMany({
    skip: (page - 1) * pageSize,
    take: pageSize,
    include: {
      user: true,
    },
  }),
  prisma.student.count(),
]);
```

---

**문서 버전**: 1.0
**최종 수정**: 2026-01-06
**작성자**: Development Team
