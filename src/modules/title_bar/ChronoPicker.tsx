import { t, tx } from '@/locale';
import { useAtlas } from '@/store/useAtlas';
import { LINEAGE_BY_ID, LINEAGE_GROUPS } from '@/data/lineages';
import { CHRONOLOGIES, periodAt } from '@/data/chronology';
import { usePopover } from '@/modules/common/usePopover';
import { useChrono } from '@/modules/time_line/useChrono';

// 纪年所依的国家。顶部横幅里显示“国名 · 当前时期”，时间轴朝代行的行首只显示国名。
// 看疆域、人物、战役时随所看的对象切换；其余时候默认随大事切换，点开可固定为某一国
export default function ChronoPicker({ year, lane = false }: { year?: number; lane?: boolean }) {
  const { id, locked, pinned } = useChrono();
  const { open, setOpen, box } = usePopover<HTMLSpanElement>();
  const lineage = LINEAGE_BY_ID.get(id);
  if (!lineage) return null;
  const period = year === undefined ? null : periodAt(id, year);
  const label = (
    <>
      {lane && <i className="chrono__dot" style={{ background: lineage.color }} />}
      <span>
        {tx(lineage.name)}
        {period && <> · {tx(period.name)}</>}
      </span>
    </>
  );
  const pick = (pin: string | null) => {
    useAtlas.getState().setChronoPin(pin);
    setOpen(false);
  };
  return (
    <span className={`chrono${lane ? ' chrono--lane' : ''}`} ref={box}>
      {locked ? (
        <span className="chrono__label" title={t('chrono_auto')}>
          {label}
        </span>
      ) : (
        <button className="chrono__label chrono__button" aria-haspopup="true" aria-expanded={open} title={t('chrono_pick')} onClick={() => setOpen(!open)}>
          {label}
          <b aria-hidden="true">▾</b>
        </button>
      )}
      {open && !locked && (
        <div className="chrono__menu">
          <button className={`chrono__follow${pinned ? '' : ' is-active'}`} aria-pressed={!pinned} onClick={() => pick(null)}>
            {t('chrono_follow')}
          </button>
          {LINEAGE_GROUPS.map((g) => (
            <div key={g.name.en} className="chrono__group" role="group" aria-label={tx(g.name)}>
              <h3>{tx(g.name)}</h3>
              {g.ids
                .filter((k) => CHRONOLOGIES[k])
                .map((k) => (
                  <button key={k} aria-pressed={pinned && k === id} className={pinned && k === id ? 'is-active' : ''} onClick={() => pick(k)}>
                    <i className="chrono__dot" style={{ background: LINEAGE_BY_ID.get(k)!.color }} />
                    {tx(LINEAGE_BY_ID.get(k)!.name)}
                  </button>
                ))}
            </div>
          ))}
        </div>
      )}
    </span>
  );
}
