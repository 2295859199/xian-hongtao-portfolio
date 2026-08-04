import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import App from './App'

describe('portfolio landmarks', () => {
  it('presents the five requested sections and core identity', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /冼弘涛/ })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: '首页' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: '个人经历' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: '精选项目' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: '个人优势' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: '联系方式' })).toBeInTheDocument()
    expect(screen.getAllByText(/2295859199@qq.com/).length).toBeGreaterThan(0)
  })

  it('offers project navigation, email contact, video media, and profile metrics', () => {
    const { container } = render(<App />)

    expect(screen.getByRole('link', { name: /查看精选项目/ })).toHaveAttribute('href', '#projects')
    expect(screen.getAllByRole('link', { name: /联系我|发送邮件/ })[0]).toHaveAttribute('href', 'mailto:2295859199@qq.com')
    expect(container.querySelector('video')).toHaveAttribute('loop')
    expect(container.querySelector('video')).toHaveProperty('muted', true)
    expect(screen.getByText('机械类赛事荣誉')).toBeInTheDocument()
    expect(screen.getByText('复杂装配规模')).toBeInTheDocument()
  })

  it('renders projects, strengths, awards, and the closing action from resume data', () => {
    render(<App />)

    expect(screen.getAllByTestId('project-card')).toHaveLength(2)
    expect(screen.getAllByTestId('strength-card')).toHaveLength(4)
    expect(screen.getAllByTestId('award-row')).toHaveLength(6)
    expect(screen.getByRole('link', { name: '返回顶部' })).toHaveAttribute('href', '#home')
  })

  it('marks only the supplied award as certificate-enabled', () => {
    render(<App />)

    expect(screen.getAllByTestId('award-row')).toHaveLength(6)
    expect(screen.getAllByRole('button', { name: /查看.*证书/ })).toHaveLength(1)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('opens and closes the supplied award certificate', () => {
    render(<App />)
    const certificateButton = screen.getByRole('button', { name: /查看.*国际赛道个人三等奖.*证书/ })

    fireEvent.click(certificateButton)
    expect(screen.getByRole('dialog', { name: '国际赛道个人三等奖证书' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /冼弘涛.*个人三等奖获奖证书/ }))
      .toHaveAttribute('src', '/certificates/gaojiaobei-international-individual-third-prize.png')
    expect(document.body.style.overflow).toBe('hidden')

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(document.body.style.overflow).toBe('')

    fireEvent.click(certificateButton)
    fireEvent.click(screen.getByRole('button', { name: '关闭证书' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(document.body.style.overflow).toBe('')
  })

  it('closes the certificate when its backdrop is clicked', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: /查看.*国际赛道个人三等奖.*证书/ }))
    fireEvent.mouseDown(screen.getByRole('dialog'))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(document.body.style.overflow).toBe('')
  })

  it('keeps certificate focus inside the modal and restores its trigger', () => {
    const { container } = render(<App />)
    const certificateButton = screen.getByRole('button', { name: /查看.*国际赛道个人三等奖.*证书/ })
    const background = container

    fireEvent.click(certificateButton)
    const closeButton = screen.getByRole('button', { name: '关闭证书' })
    expect(closeButton).toHaveFocus()
    expect(background).toHaveAttribute('inert')
    expect(background).toHaveAttribute('aria-hidden', 'true')

    fireEvent.keyDown(closeButton, { key: 'Tab' })
    expect(closeButton).toHaveFocus()
    fireEvent.keyDown(closeButton, { key: 'Tab', shiftKey: true })
    expect(closeButton).toHaveFocus()

    fireEvent.click(closeButton)
    expect(certificateButton).toHaveFocus()
    expect(background).not.toHaveAttribute('inert')
    expect(background).not.toHaveAttribute('aria-hidden')
  })

  it('presents the real automation equipment project as a local engineering archive', () => {
    render(<App />)
    const project = screen.getByRole('heading', { name: '非标自动化设备研发' }).closest('article')
    const image = project.querySelector('img')

    expect(image).toHaveAttribute('src', '/projects/automation-equipment.png')
    expect(image).toHaveClass('project-equipment')
    expect(project).toHaveTextContent('完成非标自动化机架、传动机构、机器人整机三维结构设计')
    expect(project).toHaveTextContent('铝型材、导轨、气动元件、拖链等 FA 标准件选型与建模')
    expect(project).toHaveTextContent('输出全套国标零件图、装配工程图，完成公差标注，编制完整 BOM 物料清单')
    for (const tag of ['非标机架', '传动机构', 'FA 标准件', '国标工程图', 'BOM']) {
      expect(project).toHaveTextContent(tag)
    }
  })

  it('presents the real digital twin sorting line with role and engineering outcomes', () => {
    render(<App />)
    const project = screen.getByRole('heading', { name: '数字孪生球形果蔬分拣机械臂' }).closest('article')
    const image = project.querySelector('img')

    expect(image).toHaveAttribute('src', '/projects/digital-twin-sorting-line.png')
    expect(image).toHaveClass('project-digital-twin')
    expect(project).toHaveTextContent('2026.03 – 至今')
    expect(project).toHaveTextContent('项目结构负责人')
    expect(project).toHaveTextContent('负责整机结构方案、分拣夹具非标设计，使用 SolidWorks 完成整机装配建模、干涉检查与模型轻量化优化')
    expect(project).toHaveTextContent('完成机械臂结构适配 Unity 数字孪生平台')
    expect(project).toHaveTextContent('优化冗余结构与装配约束，解决大型装配卡顿问题，提升模型仿真与实体加工可行性')
    for (const tag of ['SolidWorks', '数字孪生', 'Unity', '夹具设计', '装配优化']) {
      expect(project).toHaveTextContent(tag)
    }
  })

  it('enriches the portfolio with recruiter-relevant resume details', () => {
    render(<App />)

    expect(screen.getAllByRole('link', { name: /17363286238/ }).length).toBeGreaterThanOrEqual(3)
    for (const course of ['机械制图', '机械设计基础', '机器人技术', '自动控制原理', 'CAD 三维建模', '智能制造系统']) {
      expect(screen.getByTestId('course-list')).toHaveTextContent(course)
    }
    expect(screen.getAllByTestId('tool-group')).toHaveLength(4)
    expect(screen.getByText(/CET-4/)).toHaveTextContent('528')
    expect(screen.getByText('游标卡尺')).toBeInTheDocument()
    expect(screen.getByText('3D 打印机')).toBeInTheDocument()
    expect(screen.getByText(/动手调试与问题排查/)).toBeInTheDocument()
    expect(screen.getByText(/团队协作与快速上手/)).toBeInTheDocument()
    expect(screen.queryByText(/2007年5月|民族|政治面貌/)).not.toBeInTheDocument()
  })

  it('defines the layout, accessibility, and motion stylesheet contracts', () => {
    const css = readFileSync(`${process.cwd()}/src/styles.css`, 'utf8')

    expect(css).toContain('max-width: 1700px')
    expect(css).toContain('prefers-reduced-motion')
    expect(css).toContain(':focus-visible')
    expect(css).toMatch(/@media\s*\(max-width:/)
    expect(css).toMatch(/\.certificate-modal\s*\{[^}]*backdrop-filter:blur\(12px\)/)
    expect(css).toMatch(/\.certificate-image-wrap img\s*\{[^}]*object-fit:contain/)
  })
})
