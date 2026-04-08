import Link from 'next/link'
import { BookOpen, Search, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <section className="bg-gradient-to-br from-primary/10 via-background to-background py-24">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center mb-6">
            <BookOpen className="h-16 w-16 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">
            ร้านเช่าหนังสือออนไลน์
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            เช่าหนังสือที่คุณชื่นชอบในราคาย่อมเยา หลากหลายหมวดหมู่ให้เลือกสรร
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/books">
              <Button size="lg">
                <Search className="mr-2 h-5 w-5" />
                ค้นหาหนังสือ
              </Button>
            </Link>
            <Link href="/register">
              <Button size="lg" variant="outline">
                สมัครสมาชิกฟรี
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-10">ทำไมต้องเช่ากับเรา?</h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {[
              { icon: BookOpen, title: 'หนังสือหลากหลาย', desc: 'มีหนังสือหลายพันเล่มให้เลือก' },
              { icon: Star, title: 'ราคาสมเหตุสมผล', desc: 'เช่าในราคาเริ่มต้นเพียงไม่กี่บาทต่อวัน' },
              { icon: Search, title: 'ค้นหาง่าย', desc: 'ระบบค้นหาและกรองหนังสือที่ใช้งานง่าย' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="rounded-full bg-primary/10 p-4">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="font-semibold text-lg mb-2">{title}</h3>
                <p className="text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
