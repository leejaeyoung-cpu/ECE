import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Merge Tailwind CSS classes with clsx
 */
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

/**
 * Format date to Korean locale
 */
export function formatDate(date: Date | string): string {
    const d = typeof date === 'string' ? new Date(date) : date
    return d.toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    })
}

/**
 * Format datetime to Korean locale
 */
export function formatDateTime(date: Date | string): string {
    const d = typeof date === 'string' ? new Date(date) : date
    return d.toLocaleString('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    })
}

/**
 * Calculate percentage
 */
export function calculatePercentage(value: number, total: number): number {
    if (total === 0) return 0
    return Math.round((value / total) * 100)
}

/**
 * Format seconds to mm:ss or hh:mm:ss
 */
export function formatDuration(seconds: number): string {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60

    if (hours > 0) {
        return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`
}

/**
 * Get grade badge color
 */
export function getGradeBadgeColor(score: number, maxScore: number = 100): string {
    const percentage = (score / maxScore) * 100
    if (percentage >= 90) return 'bg-green-100 text-green-700'
    if (percentage >= 80) return 'bg-blue-100 text-blue-700'
    if (percentage >= 70) return 'bg-yellow-100 text-yellow-700'
    return 'bg-red-100 text-red-700'
}

/**
 * Get attendance status color
 */
export function getAttendanceColor(status: string): string {
    switch (status) {
        case 'PRESENT':
            return 'bg-green-100 text-green-700'
        case 'ABSENT':
            return 'bg-red-100 text-red-700'
        case 'LATE':
            return 'bg-yellow-100 text-yellow-700'
        case 'EXCUSED':
            return 'bg-blue-100 text-blue-700'
        default:
            return 'bg-gray-100 text-gray-700'
    }
}

/**
 * Get attendance status label
 */
export function getAttendanceLabel(status: string): string {
    switch (status) {
        case 'PRESENT':
            return '출석'
        case 'ABSENT':
            return '결석'
        case 'LATE':
            return '지각'
        case 'EXCUSED':
            return '공결'
        default:
            return '미정'
    }
}
