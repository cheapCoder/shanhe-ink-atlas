import { describe, expect, it } from 'vitest';
import { tidyCredit } from '../../scripts/lib/credit';

describe('配图署名', () => {
  it.each([
    ['This Photo was taken by Wolfgang Moroder. Feel free to use my photos, but please mention me as the author.', 'Wolfgang Moroder'],
    ['No machine-readable author provided. Marsyas assumed (based on copyright claims).', 'Marsyas'],
    ['The original uploader was CharlieHuang at English Wikipedia.', 'CharlieHuang'],
    ['Teofrasto_Orto_botanico_PA.jpg: tato grasso derivative work: Singinglemon (talk)', 'tato grasso; adapted by Singinglemon'],
    ['https://wellcomeimages.org/indexplus/obf_images/6f/8c/53.jpg Gallery: https://wellcomeimages.org/', 'Wellcome Collection'],
    ['AnonymousUnknown author', ''],
    ['Photograph by Mike Peel (www.mikepeel.net).', 'Photograph by Mike Peel (www.mikepeel.net).'],
    ['Marie-Lan Nguyen', 'Marie-Lan Nguyen'],
  ])('%s', (raw, tidy) => expect(tidyCredit(raw)).toBe(tidy));

  it('过长的在词句分界处截断', () => {
    const out = tidyCredit(`Drawn by an artist of the court ${'and several other hands '.repeat(12)}`);
    expect(out.length).toBeLessThanOrEqual(111);
    expect(out).toMatch(/\w…$/);
  });
});
