import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/ma-shan-zheng/400.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/500-italic.css';
import '@/styles/global.css';
import '@/styles/locale-en.css';
import App from './App';
import Fallback from '@/modules/common/Fallback';
import SpriteGallery from '@/modules/ink_sprites/SpriteGallery';

// 正文宋体按字分成上百个子集，单是样式就有百余 KB：不挡首屏，随后补上
void import('@/styles/fontsBody');

const gallery = import.meta.env.DEV && new URLSearchParams(location.search).has('sprites');

createRoot(document.getElementById('root')!).render(<StrictMode>{gallery ? <SpriteGallery /> : <Fallback><App /></Fallback>}</StrictMode>);
