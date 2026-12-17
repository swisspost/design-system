import type { AST, Rule } from 'eslint';

const LEGACY_URL_PATHS = new Set(['', '/', './', 'index.html', '/index.html', './index.html']);
const LEGACY_URL_PARAMETER_PATTERN = /[?&]path=/g;

const URL_DELIMITER_PATTERN = /[\s"'`()<>[\]{}]/;

export default {
  meta: {
    type: 'suggestion',
    messages: {
      avoidLegacyUrl:
        'Avoid using the legacy URL `{{ url }}` in favour of a bookmark URL (`/bookmark?page=<id>`).',
    },
  },

  create(context) {
    return {
      Program: () => checkProgram(context),
    };
  },
} satisfies Rule.RuleModule;

function checkProgram(context: Rule.RuleContext) {
  const sourceCode = context.sourceCode;
  const comments = sourceCode
    .getAllComments()
    .filter((comment): comment is typeof comment & { range: AST.Range } => {
      return comment.range !== undefined;
    });

  let nextPossibleStart = 0;

  for (const match of sourceCode.text.matchAll(LEGACY_URL_PARAMETER_PATTERN)) {
    const index = match.index;

    // Ignore matches inside an URL that has already been reported.
    if (index < nextPossibleStart) continue;
    // Ignore matches inside comments.
    if (comments.some(comment => index >= comment.range[0] && index < comment.range[1])) continue;

    const [start, end] = getUrlRange(sourceCode.text, index);
    nextPossibleStart = end;

    const url = sourceCode.text.slice(start, end);
    const queryStart = url.indexOf('?');
    const hashStart = url.indexOf('#');

    if (queryStart === -1 || (hashStart !== -1 && hashStart < queryStart)) continue;

    const query = url.slice(queryStart, hashStart === -1 ? undefined : hashStart);

    // Ignore legacy URLs that lead outside the manager UI (e.g. to another deployment).
    if (!LEGACY_URL_PATHS.has(url.slice(0, queryStart))) continue;
    // Ignore matches that aren't a `path` parameter of the URL (e.g. `?q=a?path=b`).
    if (!new URLSearchParams(query).has('path')) continue;

    context.report({
      messageId: 'avoidLegacyUrl',
      data: { url },
      loc: {
        start: sourceCode.getLocFromIndex(start),
        end: sourceCode.getLocFromIndex(end),
      },
    });
  }
}

function getUrlRange(text: string, index: number): [number, number] {
  let start = index;
  while (start > 0 && !URL_DELIMITER_PATTERN.test(text.charAt(start - 1))) start--;

  let end = index;
  while (
    end < text.length &&
    !URL_DELIMITER_PATTERN.test(text.charAt(end)) &&
    // A template literal placeholder (`${`) ends the URL as well.
    !text.startsWith('${', end)
  ) {
    end++;
  }

  return [start, end];
}
