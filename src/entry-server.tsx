import { prerenderToNodeStream } from 'react-dom/static';
import App from './App';
import { getLanguageAlternates, getLanguageByPath, getNotFoundSeo, getRouteByPath, INDEXABLE_ROUTES, jsonLdString, PRERENDER_PATHS } from './seo';

export const prerenderPaths = PRERENDER_PATHS;
export const indexablePaths = INDEXABLE_ROUTES.map((route) => route.path);

export const renderRoute = async (pathname: string) => {
  // Emit the completed route rather than a loading shell and a reveal script.
  let renderError: unknown;
  const { prelude } = await prerenderToNodeStream(<App initialPath={pathname} />, {
    progressiveChunkSize: Number.MAX_SAFE_INTEGER,
    onError(error) { renderError = error; },
  });
  if (renderError) throw renderError;
  prelude.setEncoding('utf8');
  let appHtml = '';
  for await (const chunk of prelude) appHtml += chunk;
  const route = getRouteByPath(pathname);
  const language = getLanguageByPath(pathname);
  return {
    appHtml,
    language,
    alternates: getLanguageAlternates(route?.pageId ?? null),
    metadata: route ?? getNotFoundSeo(language),
    jsonLd: jsonLdString(pathname),
  };
};
