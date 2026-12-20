import { LOGGED_QUERY_PARAMS } from '../constants/request-logging.constants';

const ABSOLUTE_FORM_ORIGIN = /^[a-z][a-z\d+.-]*:\/\/[^/?#]*/i;

export function toLoggableUrl(url: string): string {
  const [target] = url.replace(ABSOLUTE_FORM_ORIGIN, '').split('#');
  const queryStart = target.indexOf('?');

  if (queryStart === -1) {
    return target;
  }

  const loggedParams = [...new URLSearchParams(target.slice(queryStart))].filter(([name]) =>
    LOGGED_QUERY_PARAMS.includes(name),
  );
  const query = new URLSearchParams(loggedParams).toString();
  const path = target.slice(0, queryStart);

  return query ? `${path}?${query}` : path;
}
