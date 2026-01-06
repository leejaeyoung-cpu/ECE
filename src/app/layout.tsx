import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
    title: 'Academy LMS - 입시 학원 관리 시스템',
    description: '200명 규모 중고등 입시 학원을 위한 통합 학습 관리 시스템',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="ko">
            <body>{children}</body>
        </html>
    )
}
