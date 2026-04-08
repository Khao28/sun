import { BookOpen } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t py-8 mt-auto">
      <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
        <div className="flex items-center justify-center gap-2 mb-2">
          <BookOpen className="h-4 w-4" />
          <span className="font-semibold">ร้านเช่าหนังสือ</span>
        </div>
        <p>© {new Date().getFullYear()} สงวนลิขสิทธิ์</p>
      </div>
    </footer>
  )
}
