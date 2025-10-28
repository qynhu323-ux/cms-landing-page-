import { Card, CardContent } from "@/components/ui/card"
import { MessageCircle, BookHeart, TrendingUp, Shield, Clock, Smile } from "lucide-react"

const features = [
  {
    icon: MessageCircle,
    title: "Trò Chuyện Tự Nhiên",
    description: "Giao tiếp với Jennifer như với một người bạn thân thiết. AI hiểu ngữ cảnh và cảm xúc của bạn.",
  },
  {
    icon: BookHeart,
    title: "Nhật Ký Cảm Xúc",
    description: "Ghi lại hành trình cảm xúc của bạn. Jennifer giúp bạn theo dõi và hiểu rõ hơn về bản thân.",
  },
  {
    icon: TrendingUp,
    title: "Gợi Ý Tâm Lý",
    description: "Nhận những lời khuyên dựa trên tâm lý học hiện đại, phù hợp với tình huống của bạn.",
  },
  {
    icon: Shield,
    title: "Bảo Mật Tuyệt Đối",
    description: "Mọi cuộc trò chuyện được mã hóa và bảo mật. Riêng tư của bạn là ưu tiên hàng đầu.",
  },
  {
    icon: Clock,
    title: "Luôn Sẵn Sàng",
    description: "Jennifer có mặt 24/7, bất cứ khi nào bạn cần một ai đó lắng nghe và chia sẻ.",
  },
  {
    icon: Smile,
    title: "Thấu Hiểu & Đồng Cảm",
    description: "Được huấn luyện để thấu hiểu cảm xúc con người, Jennifer luôn đồng hành cùng bạn.",
  },
]

export function Features() {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-balance font-sans">Tính Năng Nổi Bật</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Jennifer được thiết kế với những tính năng giúp bạn chăm sóc sức khỏe tinh thần một cách toàn diện
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Card key={index} className="border-2 hover:border-primary/50 transition-colors">
              <CardContent className="p-6 space-y-4">
                <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <feature.icon className="size-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
