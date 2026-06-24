const isMobileBuild = process.env.BUILD_TARGET === 'mobile';

export const prerender = isMobileBuild;
export const ssr = !isMobileBuild;
