import { getLang, t, tx, type LocaleKey } from '@/locale';
import { useAtlas } from '@/store/useAtlas';
import { REPO_URL, SOURCES, type SourceEntry } from '@/data/sources';
import { polityLabel } from '@/data/polityNames';
import type { Correction } from '@/types';
import { useEngine } from '@/modules/map_view/useMapState';
import { formatYear } from '@/utils/year';
import './dataNotes.css';

const GROUPS: { id: SourceEntry['group']; key: LocaleKey }[] = [
  { id: 'borders', key: 'data_borders' },
  { id: 'basemap', key: 'data_basemap' },
  { id: 'content', key: 'data_content' },
  { id: 'images', key: 'data_images' },
];

const OP_LABEL: Record<string, LocaleKey> = {
  rename: 'data_op_rename',
  merge: 'data_op_merge',
  splitByLine: 'data_op_split',
  borrow: 'data_op_borrow',
  claimLand: 'data_op_land',
  transfer: 'data_op_transfer',
  draw: 'data_op_draw',
  view: 'data_op_view',
  contested: 'data_op_contested',
  drop: 'data_op_drop',
  synthetic: 'data_op_synthetic',
};

// 校勘记录里“对象 / 结果”一栏的中文说明；政权在数据里记英文规范名，显示时依该年的译名
const TERM_EN: Record<string, string> = {
  合成切片: 'Redrawn snapshot',
  台湾岛: 'Taiwan Island',
  海南岛: 'Hainan Island',
  岭南: 'Lingnan',
  敦煌: 'Dunhuang',
  西域: 'Western Regions',
  库页岛: 'Sakhalin (Kuye Island)',
  藏南地区: 'Zangnan (southern Xizang)',
  '中印边界西段、中段': 'Western and middle sectors of the China-India boundary',
};

// 只在校勘记里出现的原数据名称
const TERM_ZH: Record<string, string> = {
  'Hong Kong': '香港',
  'Jin Empire': '晋',
  'Dutch Formosa': '荷兰侵占的台湾南部',
  'Visigothic Kingdom': '西哥特王国',
  'Turkish Cypriot-administered area': '塞浦路斯北部',
};

function term(s: string | number, year: number): string {
  if (typeof s === 'number') return formatYear(s);
  // 一分为几的写作“甲 / 乙”，逐个取译名
  if (s.includes(' / ')) return s.split(' / ').map((x) => term(x, year)).join(' / ');
  if (getLang() === 'zh') return polityLabel('zh', s, year) ?? TERM_ZH[s] ?? s;
  const based = s.match(/^基于 (-?\d+) 年$/);
  if (based) return `Based on ${formatYear(Number(based[1]))}`;
  return TERM_EN[s] ?? polityLabel('en', s, year) ?? s;
}

// “对象 → 结果”。两边译名相同的是原数据写法不一，照录原名才看得出改了什么
function change({ target, result, year }: Correction): string {
  if (target === undefined || !result) return term(target ?? result ?? '', year);
  const [from, to] = [term(target, year), term(result, year)];
  return from === to ? `${target} → ${result}` : `${from} → ${to}`;
}

const noteOf = (c: Correction) => (getLang() === 'en' && c.noteEn ? c.noteEn : c.note);

// 数据说明：来源与许可、处理方法、逐条校勘记与免责声明
export default function DataNotes() {
  const open = useAtlas((s) => s.notesOpen);
  const setNotesOpen = useAtlas((s) => s.setNotesOpen);
  const engine = useEngine();
  if (!open) return null;
  const corrections = engine?.store.corrections ?? [];

  return (
    <div className="notes" role="dialog" aria-modal="true" aria-label={t('data_title')} onClick={() => setNotesOpen(false)}>
      <div className="notes__sheet" onClick={(e) => e.stopPropagation()}>
        <header className="notes__head">
          <h2 className="panel-title">{t('data_title')}</h2>
          <button className="ink-button ink-button--ghost" onClick={() => setNotesOpen(false)}>
            {t('data_close')}
          </button>
        </header>
        <p className="notes__disclaimer">{t('data_disclaimer')}</p>
        <p className="notes__repo">
          <a href={REPO_URL} target="_blank" rel="noreferrer">
            {t('data_repo')} ↗
          </a>
        </p>
        <div className="notes__grid">
          {GROUPS.map((g) => (
            <section key={g.id}>
              <h3 className="panel-section">{t(g.key)}</h3>
              {SOURCES.filter((s) => s.group === g.id).map((s) => (
                <div key={s.url} className="notes__source">
                  <a href={s.url} target="_blank" rel="noreferrer">
                    {tx(s.name)}
                  </a>
                  <span className="notes__license">{tx(s.license)}</span>
                  <p>{tx(s.detail)}</p>
                </div>
              ))}
            </section>
          ))}
        </div>
        <h3 className="panel-section">
          {t('data_corrections')}
          <span className="notes__count">{corrections.length}</span>
        </h3>
        <table className="notes__table">
          <thead>
            <tr>
              <th>{t('data_col_year')}</th>
              <th>{t('data_col_op')}</th>
              <th>{t('data_col_change')}</th>
              <th>{t('data_method')}</th>
              <th>{t('data_source')}</th>
            </tr>
          </thead>
          <tbody>
            {corrections.map((c, i) => (
              <tr key={i}>
                <td>{formatYear(c.year)}</td>
                <td>{OP_LABEL[c.op] ? t(OP_LABEL[c.op]) : c.op}</td>
                <td>{change(c)}</td>
                <td>{noteOf(c)}</td>
                <td>
                  <a href={c.source} target="_blank" rel="noreferrer">
                    {t('data_wiki')}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
