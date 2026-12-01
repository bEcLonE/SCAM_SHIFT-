import { cases, practice } from './cases'
import type { Verdict } from './cases'
import { unassessed } from './scoring'
import type { Finding, Submission } from './scoring'

export type Draft = { index:number; found:string[]; findings:Finding[]; answers:number[]; active:number; verdict:Verdict|'' }
type CaseProgress = { draft?:Draft; latest?:Submission; best?:number }
export type Progress = { entries:(CaseProgress|null)[]; lastCase:number }
export const progressKey = 'scam-shift.chapter01.v2'
export function needsChapterConsent():boolean {
  try {
    if (localStorage.getItem(progressKey)) return false
    return ['scam-shift.chapter01.v1','scam-shift.v3','scam-shift.v2','scam-shift.v1'].some(key => {
      const raw = localStorage.getItem(key)
      if (!raw) return false
      const value = JSON.parse(raw)
      return value?.entries ? value.entries.some(Boolean) : !!value
    })
  } catch { return false }
}
export const caseCode = (index:number) => index === cases.length ? 'LUYỆN TẬP' : cases[index].caseId ?? 'CASE-' + String(index + 1).padStart(3,'0')
export function freshDraft(index:number):Draft {
  return {index,found:[],answers:[],active:0,verdict:'',findings:(cases[index] ?? practice).claims.map(unassessed)}
}
export const unlocked = (progress:Progress,index:number) =>
  index === 0 || progress.entries.slice(index - 1).some((entry,offset) => !!entry?.latest || (offset > 0 && !!entry?.draft))
export const rank = (score:number) => score >= 90 ? 'S' : score >= 80 ? 'A' : score >= 65 ? 'B' : score >= 50 ? 'C' : 'D'

export function changeEntry(progress:Progress,index:number,change:(entry:CaseProgress)=>CaseProgress):Progress {
  return {
    entries:cases.map((_,i) => i === index ? change(progress.entries[index] ?? {}) : progress.entries[i] ?? null),
    lastCase:index
  }
}

export function loadProgress():Progress {
  try {
    const current = JSON.parse(localStorage.getItem(progressKey) || 'null') as Progress|null
    if (current && Array.isArray(current.entries) && Number.isInteger(current.lastCase) && cases[current.lastCase]) {
      return {...current,entries:current.entries.map((entry,index)=>{
        if (!entry || cases[index]?.caseId!=='CASE-004') return entry
        const exists=(id:string)=>Object.hasOwn(cases[index].evidence,id)
        const clean=<T extends Pick<Submission,'found'|'findings'>>(record:T):T=>({
          ...record,found:record.found.filter(exists),findings:record.findings.map(finding=>({
            ...finding,sources:finding.sources.filter(exists)
          }))
        })
        return {...entry,draft:entry.draft && clean(entry.draft),latest:entry.latest && clean(entry.latest)}
      })}
    }
  } catch { /* Storage is optional. */ }
  return {entries:cases.map(() => null),lastCase:0}
}
