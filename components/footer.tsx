import { Facebook, Instagram, Youtube, Mail } from "lucide-react"

export function Footer() {
  const footerLinks = {
    company: [
      { label: "회사소개", href: "#about" },
      { label: "핵심가치", href: "#values" },
      { label: "연혁", href: "#" },
      { label: "인재채용", href: "#" },
    ],
    products: [
      { label: "전체 제품", href: "#products" },
      { label: "프리미엄 라인", href: "#" },
      { label: "유기농 제품", href: "#" },
      { label: "시즌 특선", href: "#" },
    ],
    support: [
      { label: "고객센터", href: "#contact" },
      { label: "자주 묻는 질문", href: "#" },
      { label: "배송 정보", href: "#" },
      { label: "반품/교환", href: "#" },
    ],
  }

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Youtube, href: "#", label: "Youtube" },
    { icon: Mail, href: "#", label: "Email" },
  ]

  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">F</span>
              </div>
              <span className="font-bold text-2xl">프레시푸드</span>
            </div>
            <p className="text-background/70 mb-6 leading-relaxed text-pretty">
              자연이 선물한 신선함을 당신의 식탁으로 전달하는 프리미엄 과일 전문 기업입니다.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-lg bg-background/10 hover:bg-background/20 flex items-center justify-center transition-colors"
                  >
                    <Icon size={20} />
                  </a>
                )
              })}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">회사</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-background/70 hover:text-background transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">제품</h3>
            <ul className="space-y-2">
              {footerLinks.products.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-background/70 hover:text-background transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">고객지원</h3>
            <ul className="space-y-2">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-background/70 hover:text-background transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-background/20">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-background/60">
            <p>© 2025 프레시푸드. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-background transition-colors">
                개인정보처리방침
              </a>
              <a href="#" className="hover:text-background transition-colors">
                이용약관
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
