import { describe, expect, it } from 'vitest';
import { parsePath, pathOf } from '@/utils/permalink';
import { entryHash, parse } from '@/modules/share/urlState';

describe('固定网址', () => {
  it('路径与条目互相转换', () => {
    expect(pathOf('en', 'event', 'qin-unification')).toBe('/en/event/qin-unification/');
    expect(parsePath('/en/event/qin-unification/')).toEqual({ lang: 'en', kind: 'event', id: 'qin-unification' });
    expect(parsePath('/zh/tour/silk-road')).toEqual({ lang: 'zh', kind: 'tour', id: 'silk-road' });
    expect(parsePath('/en/')).toEqual({ lang: 'en', kind: undefined, id: undefined });
    expect(parsePath('/')).toBeNull();
    expect(parsePath('/fr/event/qin-unification/')).toBeNull();
  });

  it('每类条目都能打开对应的画面', () => {
    expect(parse(entryHash('event', 'qin-unification'))).toEqual({ event: 'qin-unification' });
    expect(parse(entryHash('figure', 'xuanzang'))).toEqual({ mode: 'figure', figure: 'xuanzang' });
    expect(parse(entryHash('nation', 'japan'))).toEqual({ mode: 'territory', lineage: 'japan' });
    expect(parse(entryHash('battle', 'korean-war'))).toEqual({ mode: 'battle', battle: 'korean-war' });
    expect(parse(entryHash('tour', 'silk-road'))).toEqual({ route: 't:silk-road' });
  });
});
