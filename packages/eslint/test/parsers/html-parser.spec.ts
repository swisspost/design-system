import { Linter } from 'eslint';
import { htmlParser } from '../../src/parsers/html';

describe('HTML parser', () => {
  it('provides ESLint with a global scope while visiting HTML nodes', () => {
    const visited: string[] = [];
    const { ast, scopeManager } = htmlParser.parseForESLint('<button>Save</button>');
    const linter = new Linter();
    const messages = linter.verify('<button>Save</button>', {
      languageOptions: { parser: htmlParser, globals: { cy: 'readonly' } },
      plugins: {
        test: {
          rules: {
            scope: {
              create() {
                return {
                  tag() {
                    visited.push('tag');
                  },
                };
              },
            },
          },
        },
      },
      rules: { 'test/scope': 'error' },
    });

    expect(scopeManager.globalScope?.type).toBe('global');
    expect(scopeManager.acquire(ast)?.type).toBe('global');
    expect(messages).toEqual([]);
    expect(visited).toEqual(['tag']);
  });
});
