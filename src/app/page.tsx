import Link from 'next/link'
import { BookOpen, Users, BarChart3, Calendar } from 'lucide-react'

export default function Home() {
    return (
        <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
            {/* Hero Section */}
            <div className="container mx-auto px-4 py-16">
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-bold text-gray-900 mb-4">
                        🎓 Academy LMS
                    </h1>
                    <p className="text-xl text-gray-600 mb-8">
                        입시 학원을 위한 통합 학습 관리 시스템
                    </p>
                    <div className="flex gap-4 justify-center">
                        <Link href="/login" className="btn-primary">
                            로그인
                        </Link>
                        <Link href="/register" className="btn-secondary">
                            회원가입
                        </Link>
                    </div>
                </div>

                {/* Features */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                    <FeatureCard
                        icon={<BookOpen className="w-8 h-8 text-primary-600" />}
                        title="온라인 강의"
                        description="동영상 강의 시청 및 진도 관리"
                    />
                    <FeatureCard
                        icon={<Users className="w-8 h-8 text-primary-600" />}
                        title="회원 관리"
                        description="학생, 학부모, 강사 통합 관리"
                    />
                    <FeatureCard
                        icon={<BarChart3 className="w-8 h-8 text-primary-600" />}
                        title="성적 관리"
                        description="시험 성적 입력 및 분석"
                    />
                    <FeatureCard
                        icon={<Calendar className="w-8 h-8 text-primary-600" />}
                        title="출결 관리"
                        description="실시간 출석 체크 및 통계"
                    />
                </div>

                {/* Status */}
                <div className="mt-16 text-center">
                    <div className="inline-block card">
                        <p className="text-sm text-gray-600 mb-2">개발 상태</p>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                            <p className="text-lg font-semibold text-gray-900">
                                Phase 1 완료 - 개발 진행 중
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}

function FeatureCard({
    icon,
    title,
    description
}: {
    icon: React.ReactNode
    title: string
    description: string
}) {
    return (
        <div className="card text-center">
            <div className="flex justify-center mb-4">{icon}</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
            <p className="text-sm text-gray-600">{description}</p>
        </div>
    )
}
