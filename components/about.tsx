import { Leaf, Award, Users } from "lucide-react"

export function About() {
  const stats = [
    { icon: Leaf, label: "친환경 재배", value: "100%" },
    { icon: Award, label: "품질 인증", value: "15+" },
    { icon: Users, label: "만족 고객", value: "50,000+" },
  ]

  return (
    <section id="about" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
              신선함에 대한
              <br />
              우리의 약속
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed text-pretty">
              프레시푸드는 2010년 설립 이래, 최고 품질의 신선한 과일을 공급하는 데 전념해 왔습니다. 우리는 농가와 직접
              협력하여 엄선된 과일만을 선별하고, 최첨단 유통 시스템을 통해 신선도를 유지합니다.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed text-pretty">
              건강한 먹거리를 제공하는 것이 우리의 사명입니다. 친환경 재배 방식을 고수하고, 철저한 품질 관리를 통해
              고객님께 최상의 제품을 제공합니다.
            </p>
            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <div key={index} className="text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-3">
                      <Icon className="text-primary" size={24} />
                    </div>
                    <div className="text-2xl sm:text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <img src="/fresh-fruit-farm-workers-harvesting.jpg" alt="과일 농장" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-6 w-48 h-48 rounded-2xl overflow-hidden border-4 border-background shadow-xl hidden sm:block">
              <img src="/organic-fruit-quality-inspection.jpg" alt="품질 검사" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
