export default function Hero() {
  return (
    <section id="home" className="hero" aria-label="首页">
      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        poster="https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&w=2400&q=90"
        aria-hidden="true"
      >
        <source src="https://cdn.coverr.co/videos/coverr-robotic-arm-in-a-factory-1573/1080p.mp4" type="video/mp4" />
      </video>
      <div className="hero-shade" />
      <div className="hero-grid" />
      <div className="container hero-content">
        <div className="hero-kicker"><span /> SMART MANUFACTURING · 2026</div>
        <h1><span>冼弘涛</span>智能制造<br />结构设计工程师</h1>
        <p className="hero-intro">以精确建模连接机械结构与数字世界。专注复杂装配、非标自动化与数字孪生结构研发。</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">查看精选项目 <span>↓</span></a>
          <a className="button button-quiet" href="mailto:2295859199@qq.com">联系我 <span>↗</span></a>
        </div>
        <div className="hero-meta">
          <div><small>EDUCATION</small><strong>天津理工大学</strong></div>
          <div><small>DISCIPLINE</small><strong>智能制造工程</strong></div>
          <div><small>FOCUS</small><strong>机械结构 / 三维建模</strong></div>
        </div>
      </div>
      <div className="scroll-cue"><span>SCROLL TO EXPLORE</span><i /></div>
    </section>
  )
}
