import { cases } from './cases'
import { AnimatedProgress, Icon } from './presentation'
import { caseCode, rank, unlocked } from './progression'
import type { Progress } from './progression'
import { evaluate, formatPoints } from './scoring'
import { DossierArt } from './dossier-art'

export function CaseArchive({progress,onOpen,onReport,onMenu,recentlyUnlocked}:{progress:Progress;recentlyUnlocked?:number|null;onOpen:(i:number)=>void;onReport:(i:number)=>void;onMenu:()=>void}) {
  return <main className="interstitial case-archive screen-enter">
    <div className="eyebrow">CHAPTER 01 / CASE ARCHIVE</div>
    <div className="archive-heading"><h1>Hồ sơ vụ việc</h1><div className="archive-progress"><span>{progress.entries.filter(item=>item?.latest).length}/{cases.length} hồ sơ hoàn thành</span>
      <AnimatedProgress label="Tiến độ hoàn thành hồ sơ" value={progress.entries.filter(item=>item?.latest).length} max={cases.length}/></div></div>
    <ol className="archive-list">{cases.map((game,i) => {
      const entry = progress.entries[i]
      const locked = !unlocked(progress,i)
      const state = locked ? 'LOCKED' : entry?.draft ? 'IN_PROGRESS' : entry?.latest ? 'COMPLETED' : 'AVAILABLE'
      const label = {LOCKED:'Chưa mở khóa',AVAILABLE:'Có thể bắt đầu',IN_PROGRESS:'Đang chơi',COMPLETED:'Đã hoàn thành'}[state]
      return <li key={game.title} className="archive-file" data-state={state} data-case={i} data-recent={i===recentlyUnlocked}>
        <div className="case-art" aria-hidden="true"><div className="case-art-grid"/><DossierArt index={i}/>
          {locked && <Icon className="case-lock" name="lock"/>}{state==='COMPLETED' && <span className="completed-mark">COMPLETED</span>}</div>
        <div className="archive-description"><div className="eyebrow">{caseCode(i)} · LEVEL {game.level}</div><h2>{game.title}</h2><p>{game.topic}</p></div>
        <div className="archive-status"><div className="archive-status-line"><strong>{label}</strong>
          {entry?.draft && <small>{entry.draft.findings.filter(item=>item.status!=='UNASSESSED').length}/{game.claims.length} nhận định</small>}
        </div>
          {locked && <small>Hoàn thành {caseCode(i-1)} để mở khóa.</small>}
        </div>
        {entry?.latest && <div className="archive-latest-score">
          <div><span>Cao nhất</span><strong aria-label={entry.best===undefined ? undefined : `${formatPoints(entry.best)} trên 100, hạng ${rank(entry.best)}`}>
            {formatPoints(entry.best ?? evaluate(game,i,entry.latest).total)}<small>/100</small></strong></div>
          <div><span>Gần nhất</span><strong>{formatPoints(evaluate(game,i,entry.latest).total)}<small>/100</small></strong></div>
        </div>}
        <div className="archive-actions">
          <button className={locked?'':'primary'} disabled={locked} aria-label={(locked ? 'Chưa mở khóa' : entry?.draft ? 'Tiếp tục' : entry?.latest ? 'Chơi lại' : 'Bắt đầu') + ' ' + caseCode(i)} onClick={() => onOpen(i)}>
            {locked ? 'Đã khóa' : entry?.draft ? 'Tiếp tục' : entry?.latest ? 'Chơi lại' : 'Bắt đầu'}
          </button>
          {entry?.latest && <button className="archive-report-button" aria-label={`Xem báo cáo gần nhất ${caseCode(i)}`} title="Xem báo cáo gần nhất" onClick={()=>onReport(i)}>
            <Icon name="document"/>
          </button>}
        </div>
      </li>
    })}</ol>
    <button onClick={onMenu}>Về menu chính</button>
  </main>
}
