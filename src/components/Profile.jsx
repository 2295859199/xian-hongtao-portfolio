import { courses, experience, stats } from '../data/portfolio'

export default function Profile() {
  return (
    <section id="profile" className="section profile" aria-label="个人经历">
      <div className="container">
        <div className="section-label"><span>01</span><p>PROFILE / EXPERIENCE</p></div>
        <div className="profile-intro">
          <h2>把复杂机械系统，<br /><em>做得更清晰、更可靠。</em></h2>
          <div className="profile-copy">
            <p>智能制造工程专业本科在读，深耕机械三维建模、工程制图与非标自动化结构设计。擅长解决大型装配卡顿、约束冲突、结构冗余与图纸不规范等实际问题。</p>
            <div className="profile-contacts">
              <a href="mailto:2295859199@qq.com">2295859199@qq.com <span>↗</span></a>
              <a href="tel:17363286238" aria-label="电话 17363286238">17363286238 <span>↗</span></a>
            </div>
          </div>
        </div>
        <div className="stats-grid">
          {stats.map((stat) => (
            <article className="stat" key={stat.label}>
              <strong>{stat.value}</strong>
              <div><h3>{stat.label}</h3><p>{stat.note}</p></div>
            </article>
          ))}
        </div>
        <div className="timeline">
          <div className="timeline-title"><span>SELECTED</span><h3>经历轨迹</h3></div>
          <div className="timeline-list">
            {experience.map((item) => (
              <article className="timeline-item" key={item.org}>
                <time>{item.period}</time>
                <div><h3>{item.role}</h3><h4>{item.org}</h4><p>{item.description}</p></div>
              </article>
            ))}
          </div>
        </div>
        <div className="courses-block">
          <div><p>CORE COURSEWORK</p><h3>主修课程</h3></div>
          <ul data-testid="course-list">
            {courses.map((course) => <li key={course}>{course}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
