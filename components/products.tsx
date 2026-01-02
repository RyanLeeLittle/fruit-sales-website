import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function Products() {
  const products = [
    {
      name: "프리미엄 사과",
      description: "아삭하고 달콤한 프리미엄 사과",
      image: "/fresh-red-apples.png",
    },
    {
      name: "유기농 딸기",
      description: "향긋하고 신선한 유기농 딸기",
      image: "/images/strawberries.png",
    },
    {
      name: "감귤 세트",
      description: "비타민이 풍부한 제주 감귤",
      image: "/fresh-tangerines-oranges.jpg",
    },
    {
      name: "열대과일",
      description: "이국적인 맛의 열대과일 모음",
      image: "/tropical-fruits-mango-pineapple.jpg",
    },
    {
      name: "국산 배",
      description: "달콤하고 시원한 국산 배",
      image: "/fresh-korean-pear.jpg",
    },
    {
      name: "포도 세트",
      description: "알이 굵고 달콤한 포도",
      image: "/fresh-grapes-bunch.jpg",
    },
  ]

  return (
    <section id="products" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            신선한 제품 라인업
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            엄선된 최고급 과일로 고객님의 건강한 식생활을 책임집니다
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {products.map((product, index) => (
            <Card
              key={index}
              className="group border-border bg-card overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-card-foreground mb-2">{product.name}</h3>
                <p className="text-muted-foreground mb-4">{product.description}</p>
                <Button
                  variant="outline"
                  className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                >
                  자세히 보기
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6">
            전체 제품 카탈로그 보기
          </Button>
        </div>
      </div>
    </section>
  )
}
