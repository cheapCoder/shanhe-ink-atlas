import { Fragment, useEffect } from 'react';
import MapView from '@/modules/map_view/MapView';
import InkDefs from '@/modules/common/InkDefs';
import { lazyPart } from '@/modules/common/lazyPart';
import TitleSeal from '@/modules/title_bar/TitleSeal';
import YearBanner from '@/modules/title_bar/YearBanner';
import ModeTabs from '@/modules/title_bar/ModeTabs';
import Timeline from '@/modules/time_line/Timeline';
import SidePanel from '@/modules/side_panel/SidePanel';
import DetailPanel from '@/modules/detail_panel/DetailPanel';
import MapOverlay from '@/modules/map_overlay/MapOverlay';
import HoverTip from '@/modules/map_overlay/HoverTip';
import MapControls from '@/modules/map_overlay/MapControls';
import IntroScreen from '@/modules/intro/IntroScreen';
import Finder from '@/modules/finder/Finder';
import ShareSheet from '@/modules/share/ShareSheet';
import DataNotes from '@/modules/data_notes/DataNotes';
import { useLocale } from '@/locale';
import { useCenter } from '@/store/useCenter';
import { loadProse, useProseVersion } from '@/data/prose';
import { usePlayback } from '@/modules/playback/usePlayback';
import { useHotkeys } from '@/modules/playback/useHotkeys';
import { useRoutePainter } from '@/modules/figure_route/useRoutePainter';
import { useBattlePainter } from '@/modules/battle_map/useBattlePainter';
import { usePlacesPainter } from '@/modules/places/usePlacesPainter';
import { useTerritoryFraming } from '@/modules/territory/useTerritoryFraming';
import { useUrlState } from '@/modules/share/urlState';
import { useDocTitle } from '@/modules/share/useDocTitle';
import { useAmbience } from '@/modules/sound/useAmbience';
import { leaveQuiz, useQuiz } from '@/modules/quiz/useQuiz';
import EmbedBar from '@/modules/embed/EmbedBar';
import { EMBED } from '@/modules/embed/embed';

const QuizPanel = lazyPart(() => import('@/modules/quiz/QuizPanel'));

export default function App() {
  const lang = useLocale((s) => s.lang);
  const center = useCenter((s) => s.center);
  const quiz = useQuiz((s) => s.on);
  // 长文与配图到达后整个界面重绘一次
  useProseVersion();
  useEffect(() => void loadProse(lang), [lang]);
  usePlayback();
  useHotkeys();
  usePlacesPainter();
  useRoutePainter();
  useBattlePainter();
  useTerritoryFraming();
  useUrlState();
  useDocTitle();
  useAmbience();
  return (
    <main className={`app app--${lang}${quiz ? ' app--quiz' : ''}${EMBED ? ' app--embed' : ''}`}>
      <InkDefs />
      <MapView />
      {/* 贴在地图上的题签按投影坐标摆放，换居中方式时重挂 */}
      <Fragment key={`${lang}-${center}`}>
        {!quiz && <MapOverlay />}
        {!quiz && <HoverTip />}
      </Fragment>
      {/* 切换语言时界面整体重挂，各处文案随之更新；地图引擎不在其内，只换标注 */}
      <Fragment key={lang}>
        {EMBED ? <EmbedBar /> : <TitleSeal />}
        {/* “识年”答题时收起一切会透露年份的界面 */}
        {quiz ? (
          <QuizPanel onGiveUp={() => leaveQuiz()} />
        ) : (
          <>
            <YearBanner />
            {!EMBED && <ModeTabs />}
            {!EMBED && <SidePanel />}
            <DetailPanel />
            <Timeline />
            {!EMBED && <DataNotes />}
          </>
        )}
        <MapControls />
        {!EMBED && (
          <>
            <Finder />
            <ShareSheet />
            <IntroScreen />
          </>
        )}
      </Fragment>
    </main>
  );
}
