const links = [
  ['经历', '#profile'],
  ['项目', '#projects'],
  ['优势', '#strengths'],
]

export default function Navbar() {
  return (
    <header className="nav-wrap">
      <nav className="container nav" aria-label="主导航">
        <a className="brand" href="#home" aria-label="冼弘涛作品集首页">
          <span className="brand-mark">X</span>
          <span>HONGTAO XIAN</span>
        </a>
        <div className="nav-links">
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </div>
        <div className="nav-actions">
          <a className="nav-phone" href="tel:17363286238" aria-label="电话 17363286238">17363286238</a>
          <a className="nav-contact" href="mailto:2295859199@qq.com">联系我 <span>↗</span></a>
        </div>
      </nav>
    </header>
  )
}
