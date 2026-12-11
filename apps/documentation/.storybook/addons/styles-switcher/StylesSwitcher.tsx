import React, { useEffect, useState } from 'react';
import { IconButton, WithTooltip } from 'storybook/internal/components';
import { STYLE_SWITCHER_EVENT } from './constants';

const THEMES = ['Post', 'Cargo'] as const;
const APPEARANCE = ['Default', 'Compact', 'Condensed'] as const;
const SCHEMES = ['Light', 'Dark'] as const;

/*
 * Stylesheets
 */
const getStylesheetUrl = (theme: string, appearance: string) => {
  return `/styles/${theme.toLowerCase()}-${appearance.toLowerCase()}.css`;
};
const possibleStylesheets = THEMES.flatMap(theme => {
  return APPEARANCE.map(appearance => getStylesheetUrl(theme, appearance));
});

/*
 * Local storage access
 */
const STORAGE_KEY_PREFIX = 'swisspost-documentation';
const store = (key: string, value: string) => {
  return localStorage.setItem(`${STORAGE_KEY_PREFIX}-${key}`, value);
};
const stored = (key: string): string | null => {
  return localStorage.getItem(`${STORAGE_KEY_PREFIX}-${key}`);
};

/*
 * Helpers
 */
const debounce = <T extends unknown[]>(callback: (...args: T) => void, timeout: number) => {
  let timer: ReturnType<typeof setTimeout> | undefined;
  return (...args: T) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      callback(...args);
    }, timeout);
  };
};

function StylesSwitcher() {
  let observer: MutationObserver;

  const [currentTheme, setCurrentTheme] = useState<string>(stored('theme') || THEMES[0]);
  const [currentAppearance, setCurrentAppearance] = useState<string>(
    stored('appearance') || APPEARANCE[0],
  );
  const [currentScheme, setCurrentScheme] = useState<string>(stored('scheme') || SCHEMES[0]);

  const [preview, setPreview] = useState<Document>();
  const [stories, setStories] = useState<NodeListOf<Element>>();
  const [stylesCodeBlocks, setStylesCodeBlocks] = useState<NodeListOf<Element>>();

  /**
   * Retrieves the preview document after the first rendering
   */
  useEffect(() => {
    const previewIFrame = document.querySelector('iframe#storybook-preview-iframe');

    if (!previewIFrame) return;

    previewIFrame.addEventListener('load', () => {
      const previewWindow = (previewIFrame as HTMLIFrameElement).contentWindow;
      if (previewWindow) setPreview(previewWindow.document);
    });
  }, []);

  /**
   * Retrieves all the stories when the preview content changes
   */
  useEffect(() => {
    if (!preview || observer) return;

    observer = new MutationObserver(
      debounce(() => {
        const storySelectors = [
          // Story in fullscreen mode (standalone)
          'body:is(.sb-main-padded, .sb-main-fullscreen, .sb-main-centered):has(> #storybook-docs[hidden])',
          // Story on docs page (nested)
          'div.sbdocs-preview',
        ];

        setStories(preview.querySelectorAll(storySelectors.join(', ')));
        setStylesCodeBlocks(preview.querySelectorAll('.docblock-source'));
      }, 200),
    );

    observer.observe(preview.body, { childList: true, subtree: true });
  }, [preview]);

  /**
   * Sets the expected stylesheet in the preview head when the theme or appearance changes.
   * The previous stylesheet is only removed once the new one has loaded,
   * so that the page is never shown without styles.
   */
  useEffect(() => {
    if (!preview) return;

    const href = getStylesheetUrl(currentTheme, currentAppearance);
    const removePreviousStylesheets = () => {
      possibleStylesheets
        .filter(stylesheet => stylesheet !== href)
        .forEach(stylesheet => {
          preview.head
            .querySelectorAll(`link[href="${stylesheet}"]`)
            .forEach(stylesheetLink => stylesheetLink.remove());
        });
    };

    const existingLink = preview.head.querySelector<HTMLLinkElement>(`link[href="${href}"]`);
    const link = existingLink ?? preview.createElement('link');
    let loaded = Boolean(existingLink);

    if (existingLink) {
      removePreviousStylesheets();
    } else {
      link.rel = 'stylesheet';
      link.href = href;
      link.addEventListener(
        'load',
        () => {
          loaded = true;
          removePreviousStylesheets();
        },
        { once: true },
      );
      preview.head.append(link);
    }

    // Drops the new stylesheet if another one is selected before it has loaded
    return () => {
      if (!loaded) link.remove();
    };
  }, [preview, currentTheme, currentAppearance]);

  useEffect(() => {
    preview?.defaultView?.dispatchEvent(
      new CustomEvent(STYLE_SWITCHER_EVENT, {
        detail: { theme: currentTheme, appearance: currentAppearance },
      }),
    );
  }, [preview, currentTheme, currentAppearance, stylesCodeBlocks]);

  /**
   * Sets the design system styles import SCSS file to the correct theme and appearance file
   */
  useEffect(() => {
    if (!stylesCodeBlocks) return;

    const t = currentTheme.toLowerCase();
    const c = currentAppearance.toLowerCase();
    const packageName = "'@swisspost/design-system-styles/";

    stylesCodeBlocks.forEach(stylesCodeBlock => {
      const sourceArray = Array.from(stylesCodeBlock.querySelectorAll('.token.string'));
      sourceArray.forEach((s, i) => {
        let source = s.innerHTML;
        // Only handle imports of the styles package (e.g. not the components package)
        if (!source.includes(packageName)) return;

        // Remove the packageName from the source to make sure we don't override it
        source = source.replace(packageName, '');

        // Check if one of the themes or appearances are in the scss path
        const theme = THEMES.find(tItem => source.indexOf(tItem.toLowerCase()) > -1);
        const appearance = APPEARANCE.find(cItem => source.indexOf(cItem.toLowerCase()) > -1);

        const updateTheme = theme && theme.toLowerCase() !== t;
        const updateAppearance = appearance && appearance.toLowerCase() !== c;

        // Only change the source if theme or appearance needs to be changed
        if (source && (updateTheme || updateAppearance)) {
          if (updateTheme) {
            source = source.replace((theme as string).toLowerCase(), t);
          }

          if (updateAppearance) {
            source = source.replace((appearance as string).toLowerCase(), c);
          }

          sourceArray[i].innerHTML = packageName + source;
        }
      });
    });
  }, [stylesCodeBlocks, currentTheme, currentAppearance]);

  /**
   * Sets the 'data-color-scheme' attribute on all story containers and nested iframes
   * (inline: false stories) when the scheme changes
   */
  useEffect(() => {
    if (!stories) return;

    const scheme = currentScheme.toLowerCase();

    // The preview body is reused when navigating from a standalone story to a docs page
    if (preview && !Array.from(stories).includes(preview.body)) {
      preview.body.removeAttribute('data-color-scheme');
    }

    stories.forEach(story => {
      story.setAttribute('data-color-scheme', scheme);
      story.querySelector('.docs-story')?.classList.add('palette', 'palette-default');

      // Update nested iframes (inline: false stories)
      story
        .querySelector('iframe')
        ?.contentDocument?.documentElement?.setAttribute('data-color-scheme', scheme);
    });
  }, [preview, stories, currentScheme]);

  /**
   * Applies selected theme and registers it to the local storage
   */
  const applyTheme = (theme: string) => {
    store('theme', theme);
    setCurrentTheme(theme);
  };

  /**
   * Applies selected appearance and registers it to the local storage
   */
  const applyAppearance = (appearance: string) => {
    store('appearance', appearance);
    setCurrentAppearance(appearance);
  };

  /**
   * Applies selected scheme and registers it to the local storage
   */
  const applyScheme = (scheme: string) => {
    store('scheme', scheme);
    setCurrentScheme(scheme);
  };

  return (
    <>
      {/* Theme dropdown */}
      <WithTooltip
        placement="bottom-end"
        trigger="click"
        closeOnOutsideClick
        tooltip={
          <div className="addon-dropdown">
            {THEMES.map(theme => (
              <IconButton
                className={'addon-dropdown__item' + (theme === currentTheme ? ' active' : '')}
                key={theme}
                onClick={() => applyTheme(theme)}
              >
                {theme}
              </IconButton>
            ))}
          </div>
        }
      >
        <IconButton className="addon-label" size="medium">
          Theme: {currentTheme}
        </IconButton>
      </WithTooltip>

      {/* Appearance dropdown */}
      <WithTooltip
        placement="bottom-end"
        trigger="click"
        closeOnOutsideClick
        tooltip={
          <div className="addon-dropdown">
            {APPEARANCE.map(appearance => (
              <IconButton
                className={
                  'addon-dropdown__item' + (appearance === currentAppearance ? ' active' : '')
                }
                key={appearance}
                onClick={() => applyAppearance(appearance)}
              >
                {appearance}
              </IconButton>
            ))}
          </div>
        }
      >
        <IconButton className="addon-label" size="medium">
          Appearance: {currentAppearance}
        </IconButton>
      </WithTooltip>

      {/* Scheme dropdown */}
      <WithTooltip
        placement="bottom-end"
        trigger="click"
        closeOnOutsideClick
        tooltip={
          <div className="addon-dropdown">
            {SCHEMES.map(scheme => (
              <IconButton
                className={'addon-dropdown__item' + (scheme === currentScheme ? ' active' : '')}
                key={scheme}
                onClick={() => applyScheme(scheme)}
              >
                {scheme}
              </IconButton>
            ))}
          </div>
        }
      >
        <IconButton className="addon-label" size="medium">
          Color Scheme: {currentScheme}
        </IconButton>
      </WithTooltip>
    </>
  );
}

export default StylesSwitcher;
