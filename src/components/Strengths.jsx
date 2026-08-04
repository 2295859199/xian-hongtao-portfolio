import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { awards, credentials, strengths, toolGroups } from '../data/portfolio'

export default function Strengths() {
  const [activeCertificate, setActiveCertificate] = useState(null)
  const modalRef = useRef(null)
  const closeButtonRef = useRef(null)
  const triggerRef = useRef(null)

  const openCertificate = (certificate, trigger) => {
    triggerRef.current = trigger
    setActiveCertificate(certificate)
  }
  const closeCertificate = () => setActiveCertificate(null)

  useEffect(() => {
    if (!activeCertificate) return undefined

    const previousOverflow = document.body.style.overflow
    const backgroundElements = Array.from(document.body.children)
      .filter((element) => element !== modalRef.current)
      .map((element) => ({
        element,
        ariaHidden: element.getAttribute('aria-hidden'),
        inert: element.hasAttribute('inert'),
      }))
    const handleEscape = (event) => {
      if (event.key === 'Escape') closeCertificate()
    }

    document.body.style.overflow = 'hidden'
    backgroundElements.forEach(({ element }) => {
      element.setAttribute('aria-hidden', 'true')
      element.setAttribute('inert', '')
    })
    document.addEventListener('keydown', handleEscape)
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      backgroundElements.forEach(({ element, ariaHidden, inert }) => {
        if (ariaHidden === null) element.removeAttribute('aria-hidden')
        else element.setAttribute('aria-hidden', ariaHidden)
        if (inert) element.setAttribute('inert', '')
        else element.removeAttribute('inert')
      })
      document.removeEventListener('keydown', handleEscape)
      triggerRef.current?.focus()
    }
  }, [activeCertificate])

  const handleBackdrop = (event) => {
    if (event.target === event.currentTarget) closeCertificate()
  }

  const handleModalKeyDown = (event) => {
    if (event.key !== 'Tab') return

    const focusableElements = modalRef.current?.querySelectorAll('button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
    if (!focusableElements?.length) {
      event.preventDefault()
      modalRef.current?.focus()
      return
    }

    const first = focusableElements[0]
    const last = focusableElements[focusableElements.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return (
    <section id="strengths" className="section strengths" aria-label="个人优势">
      <div className="container">
        <div className="section-label"><span>03</span><p>CAPABILITIES / HONORS</p></div>
        <div className="section-heading"><h2>工程能力</h2><p>建模速度是起点，结构逻辑、工程规范和落地意识决定最终质量。</p></div>
        <div className="strength-grid">
          {strengths.map((item) => (
            <article className="strength-card" data-testid="strength-card" key={item.number}>
              <span>{item.number}</span><h3>{item.title}</h3><p>{item.text}</p>
              <ul>{item.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
            </article>
          ))}
        </div>
        <div className="toolchain">
          <div className="toolchain-head"><p>PROFESSIONAL TOOLCHAIN</p><h3>专业工具链</h3></div>
          <div className="tool-grid">
            {toolGroups.map((group) => (
              <article className="tool-card" data-testid="tool-group" key={group.number}>
                <span>{group.number}</span><p>{group.subtitle}</p><h3>{group.title}</h3>
                <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
        <div className="credential-strip">
          {credentials.map((item) => (
            <article key={item.label}><span>{item.label}</span><h3>{item.value}</h3><p>{item.note}</p></article>
          ))}
        </div>
        <div className="awards-block">
          <div className="awards-title"><p>COMPETITION RECORD</p><h3>竞赛荣誉</h3><strong>06</strong></div>
          <ol>{awards.map((award, index) => (
            award.certificate ? (
              <li data-testid="award-row" key={award.title}>
                <button type="button" className="award-action" aria-label={`查看${award.certificate.heading}`} onClick={(event) => openCertificate(award.certificate, event.currentTarget)}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <p>{award.title}<small>查看证书</small></p>
                  <i>↗</i>
                </button>
              </li>
            ) : (
              <li data-testid="award-row" key={award.title}>
                <span>{String(index + 1).padStart(2, '0')}</span><p>{award.title}</p><i>↗</i>
              </li>
            )
          ))}</ol>
        </div>
      </div>
      {activeCertificate && createPortal(
        <div ref={modalRef} className="certificate-modal" role="dialog" aria-modal="true" aria-labelledby="certificate-title" tabIndex="-1" onMouseDown={handleBackdrop} onKeyDown={handleModalKeyDown}>
          <div className="certificate-panel">
            <header>
              <div><p>AWARD CERTIFICATE</p><h3 id="certificate-title">{activeCertificate.heading}</h3></div>
              <button ref={closeButtonRef} type="button" onClick={closeCertificate} aria-label="关闭证书">×</button>
            </header>
            <div className="certificate-image-wrap">
              <img src={activeCertificate.src} alt={activeCertificate.alt} />
            </div>
          </div>
        </div>,
        document.body,
      )}
    </section>
  )
}
