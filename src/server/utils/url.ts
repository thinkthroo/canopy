import urlJoin from 'url-join';

const siteUrl = 'https://canopy.thinkthroo.com';

export const getCanonicalUrl = (...paths: string[]) => urlJoin(siteUrl, ...paths);