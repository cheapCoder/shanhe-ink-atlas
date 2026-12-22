// 整理 Commons 的作者栏：去掉网址、附言、上传经过与维基页面残留的标记，只留作者或馆藏；过长时在词句分界处截断。
// 佚名一律返回空串，由界面写作“佚名”
const HOSTS: Record<string, string> = {
  'wellcomeimages.org': 'Wellcome Collection',
  'wellcomecollection.org': 'Wellcome Collection',
  'bl.uk': 'British Library',
  'parismuseescollections.paris.fr': 'Paris Musées',
  'photolib.noaa.gov': 'NOAA Photo Library',
};
const FILE_PREFIX = /(?:w:Image:|File:)?\S+\.(?:jpe?g|png|svg|tiff?|gif|djvu):\s*/gi;
const LIMIT = 110;

function clip(s: string): string {
  if (s.length <= LIMIT) return s;
  const head = s.slice(0, LIMIT);
  const stop = Math.max(head.lastIndexOf('. '), head.lastIndexOf('; '));
  if (stop > 24) return head.slice(0, stop);
  return `${head.slice(0, Math.max(head.lastIndexOf(' '), 60)).replace(/[\s,;:(]+$/, '')}…`;
}

export function tidyCredit(raw: string): string {
  let s = raw.replace(/\s+/g, ' ').trim();
  // 整段只是网址时，写明是哪家馆藏或哪位 Flickr 用户
  const host = s.match(/^https?:\/\/(?:www\.)?([^/\s]+)/)?.[1];
  if (host && HOSTS[host]) return HOSTS[host];
  const flickr = s.match(/^https?:\/\/www\.flickr\.com\/photos\/([^/\s]+)\/?$/)?.[1];
  if (flickr) return `${flickr} (Flickr)`;
  if (host && !/\s/.test(s)) return host;

  s = s
    .replace(/^This file was donated to Wikimedia Commons as part of a project by (?:the )?(.+?)\. .*$/i, '$1')
    .replace(/^This file was provided to Wikimedia Commons by (?:the )?(.+?) as part of .*$/i, '$1')
    .replace(/^This (?:photo|image|illustration) was (?:taken|made) by ([^.]+(?:\. [A-Z][^.]+)?)\. (?:Feel free|Please).*$/i, '$1')
    .replace(/^No machine-readable author provided\. (.+?) assumed.*$/i, '$1')
    .replace(/^(?:The )?original uploader was (.+?) at \S+(?: \S+)?$/i, '$1')
    .replace(/[,;.]?\s*(?:The )?original uploader was .*$/i, '')
    .replace(/[,;.]?\s*Uploaded by .*$/, '')
    .replace(/(?:Unknown author|Anonymous)+/g, '')
    .replace(FILE_PREFIX, '; ')
    .replace(/\s*[;,.]?\s*derivative work: ?/gi, '; adapted by ')
    .replace(/\(see: [^)]*\)|,? see https?:\/\/\S+/gi, '')
    .replace(/\(https?:\/\/[^)]*\)|https?:\/\/\S+/gi, '')
    .replace(/\(talk(?: ?· ?contribs)?\)|\[\d+\]|\b(?:en:)?User:|\ben:|\(?\bOwn work\)?/gi, '')
    .replace(/\(\s*\)/g, '')
    .replace(/\s+([,;.])/g, '$1')
    .replace(/\s+/g, ' ')
    .replace(/^[\s;,.:]+|[\s;,:]+$/g, '');
  return clip(s);
}
