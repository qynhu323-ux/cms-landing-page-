import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Minh Anh",
    role: "Sinh viên",
    content:
      "Jennifer đã giúp tôi vượt qua những ngày căng thẳng trong kỳ thi. Cảm giác được lắng nghe mà không bị phán xét thật tuyệt vời.",
    rating: 5,
  },
  {
    name: "Tuấn Kiệt",
    role: "Nhân viên văn phòng",
    content:
      "Tôi thường trò chuyện với Jennifer sau giờ làm việc. Những lời khuyên của cô ấy rất thực tế và dễ áp dụng.",
    rating: 5,
  },
  {
    name: "Hương Giang",
    role: "Giáo viên",
    content:
      "Nhật ký cảm xúc giúp tôi nhận ra những pattern trong tâm trạng của mình. Jennifer như một người bạn đồng hành đáng tin cậy.",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-balance font-sans">Cảm Nhận Từ Người Dùng</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Hàng nghìn người đã tin tưởng và chia sẻ cùng Jennifer
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-card hover:shadow-lg transition-shadow">
              <CardContent className="p-6 space-y-4">
                <div className="flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="size-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground leading-relaxed italic">"{testimonial.content}"</p>
                <div className="pt-4 border-t">
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
