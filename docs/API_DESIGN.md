# 📡 API 설계 문서

## 1. API 개요

### 1.1 기본 정보

- **Base URL**: `/api`
- **Protocol**: HTTPS
- **Authentication**: JWT (Bearer Token)
- **Content-Type**: `application/json`
- **API Version**: v1

### 1.2 응답 포맷

#### 성공 응답
```json
{
  "success": true,
  "data": { /* 실제 데이터 */ },
  "message": "Success message"
}
```

#### 에러 응답
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Error description",
    "details": {}
  }
}
```

### 1.3 HTTP 상태 코드

- `200 OK`: 성공
- `201 Created`: 생성 성공
- `400 Bad Request`: 잘못된 요청
- `401 Unauthorized`: 인증 실패
- `403 Forbidden`: 권한 없음
- `404 Not Found`: 리소스 없음
- `409 Conflict`: 충돌 (중복 등)
- `500 Internal Server Error`: 서버 에러

### 1.4 인증 헤더

```
Authorization: Bearer <JWT_TOKEN>
```

## 2. 인증 API (Authentication)

### 2.1 POST /api/auth/register

**설명**: 회원가입

**권한**: Public

**Request Body**:
```json
{
  "email": "student@example.com",
  "password": "password123",
  "name": "김학생",
  "role": "STUDENT",
  "studentData": {  // role이 STUDENT일 경우
    "studentNumber": "2026001",
    "grade": "고1",
    "phone": "010-1111-1111"
  },
  "teacherData": {  // role이 TEACHER일 경우
    "subject": "수학",
    "phone": "010-2222-2222",
    "bio": "서울대 수학과 졸업"
  },
  "parentData": {   // role이 PARENT일 경우
    "phone": "010-3333-3333",
    "relation": "모"
  }
}
```

**Response (201)**:
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user_123",
      "email": "student@example.com",
      "name": "김학생",
      "role": "STUDENT"
    }
  },
  "message": "회원가입이 완료되었습니다."
}
```

### 2.2 POST /api/auth/login

**설명**: 로그인

**권한**: Public

**Request Body**:
```json
{
  "email": "student@example.com",
  "password": "password123"
}
```

**Response (200)**:
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user_123",
      "email": "student@example.com",
      "name": "김학생",
      "role": "STUDENT"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": 7200
  },
  "message": "로그인 성공"
}
```

### 2.3 POST /api/auth/logout

**설명**: 로그아웃

**권한**: Authenticated

**Response (200)**:
```json
{
  "success": true,
  "message": "로그아웃되었습니다."
}
```

### 2.4 GET /api/auth/me

**설명**: 현재 로그인한 사용자 정보 조회

**권한**: Authenticated

**Response (200)**:
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user_123",
      "email": "student@example.com",
      "name": "김학생",
      "role": "STUDENT",
      "student": {
        "id": "student_123",
        "studentNumber": "2026001",
        "grade": "고1"
      }
    }
  }
}
```

## 3. 회원 관리 API (Users)

### 3.1 GET /api/users

**설명**: 사용자 목록 조회 (관리자 전용)

**권한**: ADMIN

**Query Parameters**:
- `role` (optional): 역할 필터 (STUDENT, TEACHER, PARENT, ADMIN)
- `page` (default: 1): 페이지 번호
- `limit` (default: 20): 페이지당 항목 수
- `search` (optional): 검색어 (이름, 이메일)

**Response (200)**:
```json
{
  "success": true,
  "data": {
    "users": [
      {
        "id": "user_123",
        "email": "student@example.com",
        "name": "김학생",
        "role": "STUDENT",
        "createdAt": "2026-01-06T10:00:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 150,
      "totalPages": 8
    }
  }
}
```

### 3.2 GET /api/users/:id

**설명**: 특정 사용자 상세 조회

**권한**: ADMIN, 본인

**Response (200)**:
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user_123",
      "email": "student@example.com",
      "name": "김학생",
      "role": "STUDENT",
      "student": {
        "studentNumber": "2026001",
        "grade": "고1",
        "phone": "010-1111-1111",
        "parent": {
          "name": "김학부모",
          "phone": "010-9999-9999"
        }
      },
      "createdAt": "2026-01-06T10:00:00Z"
    }
  }
}
```

### 3.3 PUT /api/users/:id

**설명**: 사용자 정보 수정

**권한**: ADMIN, 본인

**Request Body**:
```json
{
  "name": "김학생",
  "phone": "010-1111-2222",
  "address": "서울시 강남구"
}
```

**Response (200)**:
```json
{
  "success": true,
  "data": {
    "user": { /* 업데이트된 사용자 정보 */ }
  },
  "message": "정보가 업데이트되었습니다."
}
```

### 3.4 DELETE /api/users/:id

**설명**: 사용자 삭제

**권한**: ADMIN

**Response (200)**:
```json
{
  "success": true,
  "message": "사용자가 삭제되었습니다."
}
```

## 4. 강의 API (Courses)

### 4.1 GET /api/courses

**설명**: 강의 목록 조회

**권한**: Authenticated

**Query Parameters**:
- `subject` (optional): 과목 필터
- `grade` (optional): 학년 필터
- `status` (optional): 상태 필터 (PLANNED, OPEN, IN_PROGRESS, COMPLETED)
- `teacherId` (optional): 강사 ID
- `page` (default: 1): 페이지 번호
- `limit` (default: 20): 페이지당 항목 수

**Response (200)**:
```json
{
  "success": true,
  "data": {
    "courses": [
      {
        "id": "course_123",
        "title": "고1 수학 정규반",
        "subject": "수학",
        "grade": "고1",
        "teacher": {
          "id": "teacher_123",
          "name": "김선생"
        },
        "capacity": 20,
        "enrolled": 15,
        "startDate": "2026-03-01",
        "endDate": "2026-08-31",
        "status": "OPEN"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 45,
      "totalPages": 3
    }
  }
}
```

### 4.2 GET /api/courses/:id

**설명**: 강의 상세 조회

**권한**: Authenticated

**Response (200)**:
```json
{
  "success": true,
  "data": {
    "course": {
      "id": "course_123",
      "title": "고1 수학 정규반",
      "description": "수학(상) 전 범위를 다룹니다.",
      "subject": "수학",
      "grade": "고1",
      "teacher": {
        "id": "teacher_123",
        "name": "김선생",
        "bio": "서울대 수학과 졸업, 10년 경력"
      },
      "capacity": 20,
      "enrolled": 15,
      "startDate": "2026-03-01",
      "endDate": "2026-08-31",
      "schedule": [
        {"day": "MON", "time": "18:00-20:00"},
        {"day": "WED", "time": "18:00-20:00"}
      ],
      "status": "OPEN",
      "videos": [
        {
          "id": "video_123",
          "title": "1강. 다항식의 연산",
          "duration": 3600,
          "order": 1
        }
      ]
    }
  }
}
```

### 4.3 POST /api/courses

**설명**: 강의 생성

**권한**: ADMIN

**Request Body**:
```json
{
  "title": "고1 수학 정규반",
  "description": "수학(상) 전 범위",
  "teacherId": "teacher_123",
  "subject": "수학",
  "grade": "고1",
  "capacity": 20,
  "startDate": "2026-03-01",
  "endDate": "2026-08-31",
  "schedule": [
    {"day": "MON", "time": "18:00-20:00"},
    {"day": "WED", "time": "18:00-20:00"}
  ]
}
```

**Response (201)**:
```json
{
  "success": true,
  "data": {
    "course": { /* 생성된 강의 정보 */ }
  },
  "message": "강의가 개설되었습니다."
}
```

### 4.4 PUT /api/courses/:id

**설명**: 강의 수정

**권한**: ADMIN, TEACHER (자신의 강의만)

**Request Body**: (수정할 필드만 포함)
```json
{
  "title": "고1 수학 심화반",
  "capacity": 25
}
```

**Response (200)**:
```json
{
  "success": true,
  "data": {
    "course": { /* 수정된 강의 정보 */ }
  },
  "message": "강의가 수정되었습니다."
}
```

### 4.5 DELETE /api/courses/:id

**설명**: 강의 삭제

**권한**: ADMIN

**Response (200)**:
```json
{
  "success": true,
  "message": "강의가 삭제되었습니다."
}
```

## 5. 수강 신청 API (Enrollments)

### 5.1 POST /api/enrollments

**설명**: 수강 신청

**권한**: STUDENT

**Request Body**:
```json
{
  "courseId": "course_123"
}
```

**Response (201)**:
```json
{
  "success": true,
  "data": {
    "enrollment": {
      "id": "enrollment_123",
      "courseId": "course_123",
      "studentId": "student_123",
      "status": "PENDING",
      "enrolledAt": "2026-01-06T10:00:00Z"
    }
  },
  "message": "수강 신청이 완료되었습니다."
}
```

### 5.2 GET /api/enrollments/my

**설명**: 내 수강 목록 조회

**권한**: STUDENT

**Query Parameters**:
- `status` (optional): PENDING, APPROVED, REJECTED, CANCELLED

**Response (200)**:
```json
{
  "success": true,
  "data": {
    "enrollments": [
      {
        "id": "enrollment_123",
        "course": {
          "id": "course_123",
          "title": "고1 수학 정규반",
          "teacher": {
            "name": "김선생"
          }
        },
        "status": "APPROVED",
        "enrolledAt": "2026-01-06T10:00:00Z"
      }
    ]
  }
}
```

### 5.3 PUT /api/enrollments/:id/approve

**설명**: 수강 신청 승인

**권한**: ADMIN

**Response (200)**:
```json
{
  "success": true,
  "message": "수강 신청이 승인되었습니다."
}
```

### 5.4 DELETE /api/enrollments/:id

**설명**: 수강 신청 취소

**권한**: STUDENT (본인), ADMIN

**Response (200)**:
```json
{
  "success": true,
  "message": "수강 신청이 취소되었습니다."
}
```

## 6. 동영상 API (Videos)

### 6.1 GET /api/courses/:courseId/videos

**설명**: 강의 영상 목록 조회

**권한**: 수강 중인 학생, 강사, 관리자

**Response (200)**:
```json
{
  "success": true,
  "data": {
    "videos": [
      {
        "id": "video_123",
        "title": "1강. 다항식의 연산",
        "description": "다항식의 덧셈과 뺄셈",
        "url": "https://youtube.com/...",
        "duration": 3600,
        "order": 1,
        "progress": {  // 학생인 경우
          "watchedSeconds": 1800,
          "completed": false
        }
      }
    ]
  }
}
```

### 6.2 POST /api/courses/:courseId/videos

**설명**: 강의 영상 업로드

**권한**: TEACHER (자신의 강의), ADMIN

**Request Body**:
```json
{
  "title": "1강. 다항식의 연산",
  "description": "다항식의 덧셈과 뺄셈",
  "url": "https://youtube.com/watch?v=...",
  "duration": 3600,
  "order": 1
}
```

**Response (201)**:
```json
{
  "success": true,
  "data": {
    "video": { /* 생성된 영상 정보 */ }
  },
  "message": "영상이 업로드되었습니다."
}
```

### 6.3 PUT /api/videos/:id/progress

**설명**: 영상 시청 진도 업데이트

**권한**: STUDENT

**Request Body**:
```json
{
  "watchedSeconds": 1800,
  "completed": false
}
```

**Response (200)**:
```json
{
  "success": true,
  "data": {
    "progress": {
      "watchedSeconds": 1800,
      "completed": false
    }
  }
}
```

## 7. 출결 API (Attendance)

### 7.1 GET /api/attendance

**설명**: 출결 조회

**권한**: TEACHER, ADMIN

**Query Parameters**:
- `courseId` (required): 강의 ID
- `date` (optional): 날짜 (YYYY-MM-DD)
- `startDate`, `endDate` (optional): 기간 조회

**Response (200)**:
```json
{
  "success": true,
  "data": {
    "attendances": [
      {
        "id": "attendance_123",
        "student": {
          "id": "student_123",
          "name": "김학생",
          "studentNumber": "2026001"
        },
        "date": "2026-01-06",
        "status": "PRESENT",
        "note": null
      }
    ],
    "statistics": {
      "total": 20,
      "present": 18,
      "absent": 1,
      "late": 1,
      "excused": 0
    }
  }
}
```

### 7.2 POST /api/attendance

**설명**: 출석 체크

**권한**: TEACHER, ADMIN

**Request Body**:
```json
{
  "courseId": "course_123",
  "date": "2026-01-06",
  "attendances": [
    {
      "studentId": "student_123",
      "status": "PRESENT"
    },
    {
      "studentId": "student_124",
      "status": "ABSENT",
      "note": "병결"
    }
  ]
}
```

**Response (201)**:
```json
{
  "success": true,
  "message": "출석 체크가 완료되었습니다."
}
```

### 7.3 GET /api/students/:studentId/attendance

**설명**: 학생별 출결 현황 조회

**권한**: STUDENT (본인), PARENT (자녀), TEACHER, ADMIN

**Query Parameters**:
- `startDate`, `endDate` (optional): 기간

**Response (200)**:
```json
{
  "success": true,
  "data": {
    "attendances": [
      {
        "date": "2026-01-06",
        "course": {
          "title": "고1 수학 정규반"
        },
        "status": "PRESENT"
      }
    ],
    "statistics": {
      "total": 50,
      "present": 45,
      "absent": 2,
      "late": 3,
      "excused": 0,
      "attendanceRate": 90.0
    }
  }
}
```

## 8. 과제 API (Assignments)

### 8.1 GET /api/courses/:courseId/assignments

**설명**: 강의별 과제 목록 조회

**권한**: 수강생, 강사, 관리자

**Response (200)**:
```json
{
  "success": true,
  "data": {
    "assignments": [
      {
        "id": "assignment_123",
        "title": "1단원 복습 문제",
        "dueDate": "2026-01-15T23:59:59Z",
        "maxScore": 100,
        "submission": {  // 학생인 경우
          "id": "submission_123",
          "submittedAt": "2026-01-14T10:00:00Z",
          "score": 95,
          "feedback": "잘했어요!"
        }
      }
    ]
  }
}
```

### 8.2 POST /api/courses/:courseId/assignments

**설명**: 과제 출제

**권한**: TEACHER (자신의 강의), ADMIN

**Request Body**:
```json
{
  "title": "1단원 복습 문제",
  "description": "1단원에서 배운 내용을 복습하세요.",
  "dueDate": "2026-01-15T23:59:59Z",
  "maxScore": 100,
  "fileUrl": "https://s3.../assignment.pdf"
}
```

**Response (201)**:
```json
{
  "success": true,
  "data": {
    "assignment": { /* 생성된 과제 정보 */ }
  },
  "message": "과제가 출제되었습니다."
}
```

### 8.3 POST /api/assignments/:id/submit

**설명**: 과제 제출

**권한**: STUDENT

**Request Body**:
```json
{
  "content": "과제 내용...",
  "fileUrl": "https://s3.../submission.pdf"
}
```

**Response (201)**:
```json
{
  "success": true,
  "data": {
    "submission": {
      "id": "submission_123",
      "submittedAt": "2026-01-14T10:00:00Z"
    }
  },
  "message": "과제가 제출되었습니다."
}
```

### 8.4 PUT /api/submissions/:id/grade

**설명**: 과제 채점

**권한**: TEACHER, ADMIN

**Request Body**:
```json
{
  "score": 95,
  "feedback": "잘했어요! 다만 3번 문제에서..."
}
```

**Response (200)**:
```json
{
  "success": true,
  "message": "채점이 완료되었습니다."
}
```

## 9. 성적 API (Grades)

### 9.1 GET /api/courses/:courseId/exams

**설명**: 강의별 시험 목록

**권한**: 수강생, 강사, 관리자

**Response (200)**:
```json
{
  "success": true,
  "data": {
    "exams": [
      {
        "id": "exam_123",
        "title": "1학기 중간고사",
        "examDate": "2026-05-15",
        "maxScore": 100
      }
    ]
  }
}
```

### 9.2 POST /api/courses/:courseId/exams

**설명**: 시험 생성

**권한**: TEACHER (자신의 강의), ADMIN

**Request Body**:
```json
{
  "title": "1학기 중간고사",
  "examDate": "2026-05-15",
  "maxScore": 100
}
```

**Response (201)**:
```json
{
  "success": true,
  "data": {
    "exam": { /* 생성된 시험 정보 */ }
  },
  "message": "시험이 생성되었습니다."
}
```

### 9.3 POST /api/exams/:examId/grades

**설명**: 성적 입력 (일괄)

**권한**: TEACHER, ADMIN

**Request Body**:
```json
{
  "grades": [
    {
      "studentId": "student_123",
      "score": 95
    },
    {
      "studentId": "student_124",
      "score": 88
    }
  ]
}
```

**Response (201)**:
```json
{
  "success": true,
  "message": "성적이 입력되었습니다."
}
```

### 9.4 GET /api/students/:studentId/grades

**설명**: 학생별 성적 조회

**권한**: STUDENT (본인), PARENT (자녀), TEACHER, ADMIN

**Response (200)**:
```json
{
  "success": true,
  "data": {
    "grades": [
      {
        "exam": {
          "title": "1학기 중간고사",
          "examDate": "2026-05-15",
          "course": {
            "title": "고1 수학 정규반"
          }
        },
        "score": 95,
        "rank": 3,
        "maxScore": 100
      }
    ],
    "statistics": {
      "average": 92.5,
      "highest": 98,
      "lowest": 85
    }
  }
}
```

## 10. 공지사항 API (Announcements)

### 10.1 GET /api/announcements

**설명**: 공지사항 목록

**권한**: Authenticated

**Query Parameters**:
- `courseId` (optional): 강의별 공지 (null이면 전체 공지)
- `page`, `limit`: 페이지네이션

**Response (200)**:
```json
{
  "success": true,
  "data": {
    "announcements": [
      {
        "id": "announcement_123",
        "title": "겨울방학 특강 안내",
        "content": "...",
        "author": {
          "name": "관리자"
        },
        "isPinned": true,
        "viewCount": 150,
        "createdAt": "2026-01-06T10:00:00Z"
      }
    ]
  }
}
```

### 10.2 POST /api/announcements

**설명**: 공지사항 작성

**권한**: TEACHER, ADMIN

**Request Body**:
```json
{
  "courseId": "course_123",  // null이면 전체 공지
  "title": "겨울방학 특강 안내",
  "content": "...",
  "isPinned": true
}
```

**Response (201)**:
```json
{
  "success": true,
  "data": {
    "announcement": { /* 생성된 공지사항 */ }
  },
  "message": "공지사항이 등록되었습니다."
}
```

## 11. 통계 API (Statistics)

### 11.1 GET /api/admin/statistics/dashboard

**설명**: 관리자 대시보드 통계

**권한**: ADMIN

**Response (200)**:
```json
{
  "success": true,
  "data": {
    "overview": {
      "totalStudents": 200,
      "totalTeachers": 15,
      "totalCourses": 45,
      "activeCourses": 30
    },
    "attendance": {
      "today": {
        "total": 150,
        "present": 142,
        "rate": 94.7
      },
      "thisMonth": {
        "averageRate": 92.3
      }
    },
    "enrollment": {
      "pending": 12,
      "thisMonth": 35
    }
  }
}
```

---

**문서 버전**: 1.0
**최종 수정**: 2026-01-06
**작성자**: Development Team
