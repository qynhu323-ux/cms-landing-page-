import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, Facebook, Instagram, Twitter } from "lucide-react"

export function Contact() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/10">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="border-2">
            <CardContent className="p-8 md:p-12">
              <div className="text-center space-y-6">
                <h2 className="text-3xl font-bold text-balance md:text-5xl tracking-normal leading-7 px-0 font-sans">Kết Nối Với Jennifer</h2>
                <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
                  Bạn có câu hỏi hoặc muốn tìm hiểu thêm? Hãy liên hệ với chúng tôi hoặc theo dõi Jennifer trên mạng xã
                  hội
                </p>

                <div className="flex flex-wrap justify-center gap-4 pt-4">
                  <Button size="lg" variant="outline" className="gap-2 bg-transparent">
                    <Mail className="size-5" />
                    Email
                  </Button>
                  <Button size="lg" variant="outline" className="gap-2 bg-transparent">
                    <Facebook className="size-5" />
                    Facebook
                  </Button>
                  <Button size="lg" variant="outline" className="gap-2 bg-transparent">
                    <Instagram className="size-5" />
                    Instagram
                  </Button>
                  <Button size="lg" variant="outline" className="gap-2 bg-transparent">
                    <Twitter className="size-5" />
                    Twitter
                  </Button>
                </div>

                <div className="pt-8 border-t mt-8">
                  <p className="text-sm text-muted-foreground">
                    © 2025 Jennifer - Trợ Lý Tâm Lý Ảo. Được phát triển với tâm huyết để chăm sóc sức khỏe tinh thần của
                    bạn.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
