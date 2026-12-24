import { useEffect, useRef } from 'react';
import { getLang, t, tx } from '@/locale';
import type { Battle } from '@/types';
import { useAtlas } from '@/store/useAtlas';
import { EVENT_BY_ID } from '@/data/events';
import { project, type View } from '@/modules/map_view/engine/projection';
import { NARROW } from '@/modules/map_view/panelInsets';
import { useRestView } from '@/modules/map_view/useMapState';
import Anchor from '@/modules/map_overlay/Anchor';
import { presentEvent } from '@/modules/playback/usePlayback';
import { formatDated } from '@/utils/year';
import { SITE_KINDS, sideClass } from './sites';
import './battle.css';

type Box = [number, number, number, number];

// 经过卡的宽度、与印的间隔、离屏幕边缘的最小距离
const CARD_W = 230;
const CARD_GAP = 18;
const CARD_EDGE = 10;

const toScreen = (v: View, p: [number, number]) => [p[0] * v.k + v.x, p[1] * v.k + v.y];
const overlaps = (a: Box, b: Box) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];

// 地图上的战地纪事：停在某一阶段时，这一阶段的各处战事以小印标出，题写地名；
// 点开一处，旁边展开日期与经过，关联大事的可一键跳到纪事
export default function BattleSites({ battle }: { battle: Battle }) {
  const view = useRestView();
  const step = useAtlas((s) => s.battleStep);
  const focus = useAtlas((s) => s.siteFocus);
  const { setSiteFocus, setSheetFolded } = useAtlas.getState();
  // 窄屏的挂轴占着下半幅，会盖住经过卡：点开时替读者收拢，合上卡片再展开
  const lent = useRef(false);
  const pick = (i: number | null) => {
    if (i !== null && window.innerWidth <= NARROW && !useAtlas.getState().sheetFolded) {
      lent.current = true;
      setSheetFolded(true);
    }
    setSiteFocus(i);
  };
  useEffect(() => {
    if (focus !== null || !lent.current) return;
    lent.current = false;
    setSheetFolded(false);
  }, [focus, setSheetFolded]);
  const at = Math.round(step);
  if (!view || Math.abs(step - at) > 1e-3) return null;
  const sites = battle.phases[at]?.sites ?? [];
  // 题签择位：先放下全部印，再依次为题签在右、左两侧找空处；挤不下的只留印，悬停时提示地名
  const zh = getLang() === 'zh';
  const boxes: Box[] = [];
  const marks = sites.map((s) => {
    const [x, y] = toScreen(view, project(s.coord));
    boxes.push([x - 12, y - 12, x + 12, y + 12]);
    return { x, y };
  });
  const sides = marks.map(({ x, y }, i) => {
    const name = tx(sites[i].name);
    const w = zh ? [...name].length * 16 + 10 : name.length * 7.6 + 10;
    const right: Box = [x + 13, y - 10, x + 13 + w, y + 10];
    const left: Box = [x - 13 - w, y - 10, x - 13, y + 10];
    // 靠右边缘的纪事先试左侧，免得被挂轴遮住
    const order = x > view.width * 0.62 ? [left, right] : [right, left];
    const free = order.find((b) => !boxes.some((o, j) => j !== i && overlaps(o, b)));
    if (free) boxes.push(free);
    return free ? (free === left ? 'left' : 'right') : null;
  });
  return (
    <>
      {sites.map((s, i) => {
        const { x } = marks[i];
        const kind = SITE_KINDS[s.kind];
        const open = focus === i;
        const event = s.event ? EVENT_BY_ID.get(s.event) : undefined;
        const flip = sides[i] === 'left' || (sides[i] === null && x > view.width * 0.62);
        // 展开的经过卡较宽，只按屏幕位置决定朝向：靠右才朝左展开，免得被左侧挂轴挡住
        const cardFlip = x > view.width * 0.62;
        // 屏幕窄得两侧都放不下时，经过卡改到印的下方，左右不出屏幕
        const cardW = Math.min(CARD_W, view.width - CARD_EDGE * 2);
        const left = cardFlip ? x - CARD_GAP - cardW : x + CARD_GAP;
        const fit = Math.min(Math.max(left, CARD_EDGE), view.width - CARD_EDGE - cardW);
        return (
          <Anchor key={`${at}-${i}`} at={project(s.coord)} className={`battle-site${open ? ' is-open' : ''}${flip ? ' is-flip' : ''}`} zIndex={open ? 2 : undefined}>
            <button
              className={`battle-site__seal seal ${sideClass(s.side)}`}
              onClick={() => pick(open ? null : i)}
              title={sides[i] ? undefined : tx(s.name)}
              aria-label={`${t(kind.key)}: ${tx(s.name)}`}
              aria-expanded={open}
            >
              {kind.glyph}
            </button>
            {!open && sides[i] && <span className="battle-site__label">{tx(s.name)}</span>}
            {open && (
              <div className={`battle-site__card${fit === left ? '' : ' is-below'}`} style={{ left: fit - x, width: cardW }}>
                <b>{tx(s.name)}</b>
                {s.date && <em className="latin">{formatDated(parseInt(s.date, 10), s.date)}</em>}
                <p>{tx(s.note)}</p>
                {event && (
                  <button
                    className="chip"
                    onClick={() => presentEvent(event, false)}
                  >
                    <i className="seal station__seal">事</i>
                    {tx(event.title)}
                  </button>
                )}
              </div>
            )}
          </Anchor>
        );
      })}
    </>
  );
}
