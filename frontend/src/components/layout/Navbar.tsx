'use client'

import Link from 'next/link'
import { BookOpen, LogOut, User, LayoutDashboard } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuthStore } from '@/store/authStore'
import { useLogout } from '@/hooks/useAuth'

export function Navbar() {
  const { user, isAuthenticated } = useAuthStore()
  const logout = useLogout()

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <BookOpen className="h-6 w-6 text-primary" />
          <span>ร้านเช่าหนังสือ</span>
        </Link>

        <div className="flex items-center gap-2">
          <Link href="/books">
            <Button variant="ghost" size="sm">หนังสือทั้งหมด</Button>
          </Link>

          {isAuthenticated ? (
            <>
              <Link href="/rentals">
                <Button variant="ghost" size="sm">การเช่าของฉัน</Button>
              </Link>
              {user?.role === 'ADMIN' && (
                <Link href="/admin">
                  <Button variant="ghost" size="sm">
                    <LayoutDashboard className="mr-1 h-4 w-4" />
                    Admin
                  </Button>
                </Link>
              )}
              <span className="text-sm text-muted-foreground hidden sm:block">
                สวัสดี, {user?.name}
              </span>
              <Button variant="outline" size="sm" onClick={logout}>
                <LogOut className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" size="sm">เข้าสู่ระบบ</Button>
              </Link>
              <Link href="/register">
                <Button size="sm">สมัครสมาชิก</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
