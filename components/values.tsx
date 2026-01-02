import { Sprout, ShieldCheck, Heart, Truck } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function Values() {
  const values = [
    {
      icon: Sprout,
      title: "친환경 재배",
      description: "화학 비료를 사용하지 않고 자연 그대로의 방식으로 재배된 과일만을 선별합니다.",
    },
    {
      icon: ShieldCheck,
      title: "철저한 품질관리",
      description: "수확부터 배송까지 모든 과정에서 엄격한 품질 기준을 적용하여 최상의 제품을 보장합니다.",
    },
    {
      icon: Heart,
      title: "고객 만족",
      description: "고객의 건강과 만족을 최우선으로 생각하며, 언제나 최선의 서비스를 제공합니다.",
    },
    {
      icon: Truck,
      title: "신속한 배송",
      description: "첨단 콜드체인 시스템으로 수확 후 24시간 이내에 신선한 과일을 배송합니다.",
    },
  ]

  return (
    <section id="values" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            우리의 핵심 가치
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            프레시푸드가 지키는 네 가지 원칙으로 고객님께 최고의 가치를 전달합니다
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <Card key={index} className="border-border bg-card hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 mb-4">
                    <Icon className="text-primary" size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-card-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-pretty">{value.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
