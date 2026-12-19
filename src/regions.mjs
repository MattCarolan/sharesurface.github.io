// Enable only after eu-west-2 and the additional managed location flow have
// passed production checks. This list feeds storage, help and the Trust Center.
export const londonLive = true;
export const regions = [
  ['ca','Canada',['Central Canada']],
  ['us','United States',['N. Virginia','Oregon']],
  ['au','Australia',['Sydney']],
  ['de','Germany',['Frankfurt']],
  ['jp','Japan',['Tokyo']],
  ['in','India',['Mumbai']],
  ...(londonLive ? [['gb','United Kingdom',['London']]] : [])
];
export const countryNames = new Intl.ListFormat('en-GB', { type: 'disjunction' })
  .format(regions.map(([code,name]) => ['us','gb'].includes(code) ? 'the ' + name : name));
export const regionCount = regions.reduce((sum,[,,places]) => sum + places.length, 0);
