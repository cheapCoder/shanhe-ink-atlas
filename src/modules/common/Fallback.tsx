import { Component, type ReactNode } from 'react';
import { t } from '@/locale';

// 最外层的兜底：界面某处出错时给出说明与重新载入，不留一张白纸。眼前的画面记在网址里，载入后仍在原处
export default class Fallback extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="app">
        <div className="part-failed" role="alert">
          <p>{t('app_broken')}</p>
          <button className="ink-button" onClick={() => location.reload()}>
            {t('app_reload')}
          </button>
        </div>
      </main>
    );
  }
}
