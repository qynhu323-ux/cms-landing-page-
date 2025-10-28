import { Button } from "@/components/ui/button"
import { Heart, Sparkles } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-secondary/30 to-accent/20">
      <div className="container mx-auto px-4 py-20 md:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <Sparkles className="size-4" />
              <span>Trợ Lý Tâm Lý AI Thông Minh</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-balance leading-tight font-sans">
              Xin chào, tôi là <span className="text-primary">Jennifer</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground text-pretty leading-relaxed max-w-2xl">
              Một không gian an toàn để bạn chia sẻ cảm xúc, giải tỏa căng thẳng và nhận được những lời khuyên tinh tế,
              thấu hiểu. Tôi luôn ở đây, lắng nghe bạn 24/7.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-base">
                <Heart className="mr-2 size-5" />
                Bắt Đầu Trò Chuyện
              </Button>
              <Button size="lg" variant="outline" className="text-base bg-transparent">
                Tìm Hiểu Thêm
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/20 to-secondary/20 rounded-full blur-3xl" />
              <img
                src="/serene-psychology-assistant-jennifer-warm-welcoming.jpg"
                alt="Jennifer - Trợ Lý Tâm Lý Ảo"
                className="relative rounded-3xl shadow-2xl object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-10 size-32 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 size-40 bg-accent/10 rounded-full blur-3xl" />
    </section>
  )
}
