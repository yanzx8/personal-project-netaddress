import { site } from './data/site.js'
import { getProjectBySlug } from './data/projects.js'

export const HOME_META = { title: site.seo.title, description: site.seo.description }

export const ABOUT_META = {
  title: `关于 — ${site.name}`,
  description: `关于 ${site.name}：${site.title}。个人简介与技能栈。`,
}

export const NOT_FOUND_META = {
  title: `页面未找到（404） — ${site.name}`,
  description: '页面不存在或项目已下线',
}

export function projectMeta(project) {
  return { title: `${project.title} — ${site.name}`, description: project.summary }
}

export function resolveRouteMeta(to) {
  if (to.name === 'home') return HOME_META
  if (to.name === 'about') return ABOUT_META
  if (to.name === 'project') {
    const project = getProjectBySlug(to.params.slug)
    if (project) return projectMeta(project)
  }
  return NOT_FOUND_META
}
