import 'cypress-real-events';
import { HEADER_ID } from './helper/header';

const HEADER_CONFIGS = [
  'portal',
  'microsite',
  'one-pager',
  'application',
  'application-with-side-navigation',
];
const VIEWPORTS: Record<string, Cypress.ViewportPreset> = {
  desktop: 'macbook-15',
  tablet: 'ipad-2',
  mobile: 'iphone-6',
};

describe('header', () => {
  function getContentTop() {
    return cy.get('.container').then($container => Math.round($container.position().top));
  }

  // Some stories switch the appearance stylesheet while rendering (e.g. compact),
  // the content position is only comparable once the stylesheet in use is the loaded one
  function waitForAppearanceStylesheet() {
    cy.document().should(doc => {
      const links = Array.from(
        doc.head.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"][href*="post-"]'),
      );
      expect(links.length).to.be.greaterThan(0);
      links.forEach(link => expect(link.sheet?.href).to.eq(link.href));
    });
  }

  function checkLayoutShift() {
    cy.get('@header').should('exist');
    waitForAppearanceStylesheet();

    // get the content position before the header is hydrated
    let initialContentTop: number;
    getContentTop().then(pos => {
      initialContentTop = pos;
      cy.log(`content position before header hydration: ${pos.toString()}`);
      cy.get('@header').invoke('attr', 'data-hydrated').should('not.exist');
    });

    // check the content position did not change when the header is hydrated
    cy.get('@header')
      .invoke('attr', 'data-hydrated')
      .should('exist')
      .then(() => {
        getContentTop().should('eq', initialContentTop);
      });
  }

  HEADER_CONFIGS.forEach(config => {
    describe(config.replaceAll('-', ' '), () => {
      beforeEach(() => {
        // keeps the header unhydrated until the content position was measured
        cy.intercept('**/post-header.entry.js', req =>
          req.continue(res => {
            res.setDelay(1000);
          }),
        );
        cy.visit(`/iframe.html?id=${HEADER_ID}--${config}`);
        cy.get('post-header').as('header');
      });

      Object.entries(VIEWPORTS).forEach(([viewportName, viewportPreset]) => {
        // Known issue: on mobile the unhydrated application header reserves less height than the hydrated one
        const knownShift = config.startsWith('application') && viewportName === 'mobile';
        const testFn = knownShift ? it.skip : it;

        testFn(`should not shift layout on ${viewportName}`, () => {
          cy.viewport(viewportPreset);
          checkLayoutShift();
        });
      });
    });
  });

  describe('burger menu rendering', () => {
    const slots = ['main-nav', 'audience', 'global-nav-secondary'];

    function checkBurgerMenu(shouldRender: boolean) {
      cy.get('@header').should(shouldRender ? 'have.attr' : 'not.have.attr', 'data-burger-menu');
      cy.get('@header')
        .shadow()
        .find('.burger-menu')
        .should(shouldRender ? 'exist' : 'not.exist');
      cy.get('@header')
        .shadow()
        .find('.burger-button')
        .should(shouldRender ? 'be.visible' : 'not.exist');
      ['global-nav-secondary', 'language-menu'].forEach(slot => {
        cy.get('@header')
          .shadow()
          .find(`.global-header slot[name="${slot}"]`)
          .should(shouldRender ? 'not.exist' : 'exist');
      });
    }

    beforeEach(() => {
      cy.getComponent('header', HEADER_ID);
      slots.forEach(slot => {
        cy.get('@header').find(`[slot="${slot}"]`).invoke('empty');
      });
    });

    Object.entries(VIEWPORTS).forEach(([viewportName, viewportPreset]) => {
      describe(viewportName, () => {
        beforeEach(() => {
          cy.viewport(viewportPreset);
        });

        it('should not render when none of the slots has content', () => {
          checkBurgerMenu(false);
        });

        slots.forEach(slot => {
          it(`should render only on tablet and mobile when only ${slot} has content`, () => {
            slots
              .filter(otherSlot => otherSlot !== slot)
              .forEach(otherSlot => {
                cy.get('@header').find(`[slot="${otherSlot}"]`).invoke('remove');
              });
            cy.get('@header')
              .find(`[slot="${slot}"]`)
              .invoke('html', '<ul><li><a href="/letters">Letters</a></li></ul>');
            checkBurgerMenu(viewportName !== 'desktop');
          });
        });

        slots.forEach(slot => {
          it(`should count a directly slotted link in ${slot} as content`, () => {
            cy.get('@header')
              .find(`[slot="${slot}"]`)
              .invoke('replaceWith', `<a slot="${slot}" href="/letters">Letters</a>`);
            checkBurgerMenu(viewportName !== 'desktop');
          });
        });
      });
    });

    slots.forEach(slot => {
      it(`should count a later populated element assigned to ${slot}`, () => {
        cy.viewport(VIEWPORTS.mobile);
        cy.get('@header').invoke('append', `<a slot="${slot}" href="/letters">Letters</a>`);
        checkBurgerMenu(true);
      });

      it(`should ignore ${slot} attributes on elements that are not direct children`, () => {
        cy.viewport(VIEWPORTS.mobile);
        cy.get('@header').invoke(
          'append',
          `<div><a slot="${slot}" href="/letters">Letters</a></div>`,
        );
        checkBurgerMenu(false);
      });
    });
  });

  describe('DOM reattachment & state', { viewportHeight: 1000, viewportWidth: 400 }, () => {
    beforeEach(() => {
      cy.getComponent('header', HEADER_ID);
    });

    const removeAndReattachHeader = () => {
      cy.get('@header').then($header => {
        const headerElement = $header[0];
        headerElement.remove();
        cy.document().then(doc => {
          doc.body.prepend(headerElement);
        });
      });
    };

    it('should close mobile nav menu after reattaching header', () => {
      cy.get('div.burger-menu.extended').should('not.exist');
      cy.get('post-togglebutton').click();
      cy.get('div.burger-menu.extended').should('exist');

      removeAndReattachHeader();

      cy.get('div.burger-menu.extended').should('not.exist');
    });

    it('should release scroll lock after reattaching header', () => {
      cy.get('[data-post-scroll-locked]').should('not.exist');

      cy.get('post-togglebutton').click();
      cy.get('[data-post-scroll-locked]').should('exist');

      removeAndReattachHeader();

      cy.get('[data-post-scroll-locked]').should('not.exist');
    });

    it('should render a language menu added after the initial render as a list in the burger menu', () => {
      cy.get('@header')
        .find('post-language-menu')
        .should('have.attr', 'variant', 'list')
        .then($languageMenu => {
          const languageMenu = $languageMenu[0];

          // Parse a new, not yet upgraded element, like frameworks do when re-rendering
          const template = document.createElement('template');
          template.innerHTML = languageMenu.outerHTML;
          const newLanguageMenu = template.content.firstElementChild as HTMLElement;
          newLanguageMenu.removeAttribute('variant');
          delete newLanguageMenu.dataset.hydrated;

          languageMenu.remove();
          cy.get('@header').then($header => $header[0].append(newLanguageMenu));
        });

      cy.get('@header').find('post-language-menu').should('have.attr', 'data-hydrated');
      cy.get('@header').find('post-language-menu').should('have.attr', 'variant', 'list');
    });

    it('should log an error if the textMenu prop is not set', () => {
      cy.window().then(win => {
        cy.spy(win.console, 'error').as('consoleError');
      });
      cy.get('@header').invoke('attr', 'text-menu').should('not.be.empty').and('not.eq', '0');
      cy.get('@consoleError').should('not.be.called');
      // Remove burger menu label
      cy.get('@header').invoke('removeAttr', 'text-menu');
      cy.get('@consoleError').should('be.called');
    });

    it('should close both megadropdown and mobile menu with one click', () => {
      // Open mobile menu
      cy.get('post-togglebutton').click();
      cy.get('div.burger-menu.extended').should('exist');
      // Open megadropdown
      cy.get('post-megadropdown-trigger').first().click();
      cy.get('post-megadropdown').find('.back-button').should('be.visible');
      // Click menu button to close both
      cy.get('post-togglebutton').click();
      cy.get('div.burger-menu.extended').should('not.exist');
      cy.get('post-megadropdown').find('.back-button').should('not.be.visible');
    });

    it('should animate megadropdown open after forced close', () => {
      // Open mobile menu and megadropdown
      cy.get('post-togglebutton').click();
      cy.get('div.burger-menu.extended').should('exist');
      cy.get('post-megadropdown-trigger').first().should('be.visible').click();
      cy.get('post-megadropdown').find('.back-button').should('be.visible');

      // Force close by toggling menu
      cy.get('post-togglebutton').click();
      cy.get('div.burger-menu.extended').should('not.exist');
      cy.get('post-megadropdown').find('.back-button').should('not.be.visible');

      // Reopen mobile menu before clicking the trigger again
      cy.get('post-togglebutton').click();
      cy.get('div.burger-menu.extended').should('exist');
      cy.get('post-megadropdown-trigger').first().should('be.visible').click();

      // Check if animation is applied
      cy.get('post-megadropdown')
        .shadow()
        .find('.back-button')
        .should('be.visible')
        .should('have.css', 'opacity', '1');
    });

    it('should update active class when active link changes within the same or different megadropdown', () => {
      cy.get('post-megadropdown#letters a[href="/sch"]').first().as('lettersFirstLink');
      cy.get('post-megadropdown#letters a[href="/kl"]').first().as('lettersSecondLink');
      cy.get('post-megadropdown#packages a[href="/sch"]').first().as('packagesLink');

      cy.get('post-megadropdown-trigger').find('button').first().as('lettersTrigger');
      cy.get('post-megadropdown-trigger').find('button').eq(1).as('packagesTrigger');

      // Activate first link
      cy.get('@lettersFirstLink').then($link => $link.attr('aria-current', 'page'));
      cy.get('@lettersFirstLink').should('have.attr', 'aria-current', 'page');
      cy.get('@lettersTrigger').should('have.class', 'active');
      cy.get('@packagesTrigger').should('not.have.class', 'active');

      // Move active link within the same megadropdown
      cy.get('@lettersFirstLink').then($link => $link.removeAttr('aria-current'));
      cy.get('@lettersSecondLink').then($link => $link.attr('aria-current', 'page'));

      cy.get('@lettersTrigger').should('have.class', 'active');
      cy.get('@packagesTrigger').should('not.have.class', 'active');

      // Move active link to a different megadropdown
      cy.log('Change active link to a different megadropdown');
      cy.get('@lettersSecondLink').then($link => $link.removeAttr('aria-current'));
      cy.get('@packagesLink').then($link => $link.attr('aria-current', 'page'));

      cy.get('@lettersTrigger').should('not.have.class', 'active');
      cy.get('@packagesTrigger').should('have.class', 'active');
    });
  });

  // The local header of this story only has a height on desktop
  describe(
    'local header height on window resize',
    { viewportWidth: 1280, viewportHeight: 720 },
    () => {
      const HEIGHT_PROPERTY = '--post-local-header-expanded-height';
      const OUTDATED_HEIGHT = '1px';

      beforeEach(() => {
        cy.getComponent('header', HEADER_ID);
        cy.get('@header').shadow().find('.local-header').should('be.visible');
      });

      // The size of the local header does not change in these tests,
      // so an outdated height can only be corrected by the resize handler
      const setOutdatedHeight = (win: Window) => {
        win.document.documentElement.style.setProperty(HEIGHT_PROPERTY, OUTDATED_HEIGHT);
      };

      const getHeight = () =>
        cy.document().its('documentElement.style').invoke('getPropertyValue', HEIGHT_PROPERTY);

      const checkHeightUpdate = () => {
        cy.window().then(win => {
          setOutdatedHeight(win);
          win.dispatchEvent(new Event('resize'));
        });

        cy.get('@header')
          .shadow()
          .find('.local-header')
          .then($localHeader => {
            getHeight().should('eq', `${$localHeader[0].clientHeight}px`);
          });
      };

      it('should update the height', () => {
        checkHeightUpdate();
      });

      it('should update the height after reattaching header', () => {
        cy.get('@header').then($header => {
          const header = $header[0];
          const { body } = header.ownerDocument;
          header.remove();
          body.prepend(header);
        });

        checkHeightUpdate();
      });

      it('should not update the height once the header is removed', () => {
        cy.get('@header').then($header => {
          const header = $header[0];
          const win = header.ownerDocument.defaultView;

          // The second event is throttled, so it is still pending when the header is removed
          win.dispatchEvent(new Event('resize'));
          win.dispatchEvent(new Event('resize'));
          header.remove();
          setOutdatedHeight(win);
        });

        cy.wait(200);
        getHeight().should('eq', OUTDATED_HEIGHT);
      });
    },
  );

  describe('responsive behavior', () => {
    describe('local navigation', () => {
      const localNavNextToTitle = 'slot[name="title"] + slot[name="local-nav"]';
      const localNavNextToMainNav = 'slot[name="main-nav"] + slot[name="local-nav"]';

      beforeEach(() => {
        cy.getComponent('header', HEADER_ID, 'microsite');
        cy.get('@header').find('[slot="title"]').as('title');
      });

      it('should show the local navigation next to the title', () => {
        cy.get('@header').shadow().find(localNavNextToTitle).should('exist');
        cy.get('@header').shadow().find(localNavNextToMainNav).should('not.exist');
      });

      it('should show the local navigation next to the main navigation', () => {
        cy.get('@title').then($title => {
          $title[0].remove();
        });

        cy.get('@header').shadow().find(localNavNextToMainNav).should('exist');
        cy.get('@header').shadow().find(localNavNextToTitle).should('not.exist');
      });

      it('should show the local navigation in the mobile menu when the page is scrolled', () => {
        cy.viewport('iphone-6');

        // Initial state
        cy.get('@title').should('be.visible');
        cy.get('div.burger-menu.extended').should('not.exist');

        cy.scrollTo(0, 500);

        // Page is scrolled down
        cy.get('@title').should('be.visible');
        cy.get('post-togglebutton').click();

        // Burger menu is opened
        cy.get('div.burger-menu.extended').should('exist').should('be.visible');
        cy.get('@title').should('be.visible');
      });

      it('should not collapse the local header on scroll when a title is present', () => {
        cy.viewport(1920, 1080);

        cy.get('@header').shadow().find('.local-header').should('be.visible');

        cy.scrollTo(0, 500);
        cy.document()
          .its('documentElement')
          .should($html => {
            expect(
              Number.parseFloat($html.style.getPropertyValue('--post-header-scroll-top')),
            ).to.be.greaterThan(0);
          });

        // per design, a header with a title intentionally keeps the local header expanded on scroll
        cy.get('@header').should('not.have.attr', 'data-expanded');
        cy.get('@header').shadow().find('.local-header').should('be.visible');
      });
    });

    describe('login button on mobile', () => {
      beforeEach(() => {
        cy.viewport('iphone-6');
        cy.getComponent('header', HEADER_ID);
      });

      it('should visually hide the login label without removing it from the DOM', () => {
        cy.get('@header')
          .find('[slot="post-login"]')
          .shadow()
          .find('.login-link')
          .as('loginControl');

        cy.get('@loginControl').find('span').should('exist').and('contain.text', 'Login');

        cy.get('@loginControl')
          .find('span')
          .first()
          .then($label => {
            const rect = $label[0].getBoundingClientRect();
            expect(rect.width).to.be.lte(1);
            expect(rect.height).to.be.lte(1);

            const style = globalThis.getComputedStyle($label[0]);
            expect(style.display).not.to.equal('none');
            expect(style.visibility).not.to.equal('hidden');
          });
      });

      it('should keep the login label accessible to screen readers', () => {
        cy.get('@header')
          .find('[slot="post-login"]')
          .shadow()
          .find('.login-link')
          .as('loginControl');

        cy.get('@loginControl').should('not.have.attr', 'aria-hidden', 'true');
        cy.get('@loginControl').find('span').should('not.have.attr', 'aria-hidden', 'true');

        cy.get('@loginControl')
          .invoke('text')
          .then(text => {
            expect(text.trim()).to.equal('Login');
          });
      });
    });

    describe('language menu interactions', () => {
      beforeEach(() => {
        cy.viewport(1920, 1080);
        cy.getComponent('header', HEADER_ID, 'microsite');
      });

      function openLanguageMenu() {
        cy.get('@header')
          .find('post-language-menu')
          .shadow()
          .find('post-menu-trigger')
          .find('button')
          .should('have.attr', 'aria-expanded', 'false')
          .as('langTrigger');

        cy.get('@langTrigger').click({ scrollBehavior: false });

        cy.get('@header').find('post-language-menu-item').should('be.visible');
      }

      it('should open a megadropdown on click even if the language menu was left open while scrolled, without affecting scroll position', () => {
        openLanguageMenu();

        cy.scrollTo(0, 500);
        cy.wait(300);

        cy.get('post-megadropdown-trigger:visible').first().invoke('attr', 'for').as('targetId');

        cy.window()
          .its('scrollY')
          .then(scrollYBeforeClick => {
            cy.get('post-megadropdown-trigger:visible')
              .first()
              .find('button')
              .click({ force: true });

            cy.get('post-megadropdown-trigger:visible')
              .first()
              .shadow()
              .find('button')
              .should('have.attr', 'aria-expanded', 'true');

            cy.window().its('scrollY').should('eq', scrollYBeforeClick);
          });
      });
    });

    describe('animation on switching between dropdowns', () => {
      beforeEach(() => {
        cy.viewport(1920, 1080);
        cy.getComponent('header', HEADER_ID);
        cy.get('post-megadropdown-trigger[data-hydrated]')
          .should('have.length.at.least', 2)
          .as('triggers');
      });

      it('should play the entry animation when opening the first dropdown', () => {
        cy.get('@triggers').eq(0).find('button').click({ force: true });
        cy.get('post-megadropdown')
          .eq(0)
          .find('.megadropdown')
          .should($el => {
            expect($el.get(0).getAnimations().length).to.be.greaterThan(0);
          });
      });

      it('should not replay the entry animation when switching directly to another dropdown', () => {
        cy.get('@triggers').eq(0).find('button').click({ force: true });
        cy.get('@triggers').eq(0).find('button').should('have.attr', 'aria-expanded', 'true');

        cy.get('@triggers').eq(1).find('button').click({ force: true });
        cy.get('@triggers').eq(1).find('button').should('have.attr', 'aria-expanded', 'true');

        cy.get('post-megadropdown')
          .eq(1)
          .find('.megadropdown')
          .should($el => {
            expect($el.get(0).getAnimations().length).to.eq(0);
          });
      });
    });

    describe('layout stability while resizing', () => {
      const widths = [1400, 1200, 1024, 992, 900, 768];

      it('should not show both desktop and mobile nav affordances at any intermediate width', () => {
        cy.visit(`/iframe.html?id=${HEADER_ID}--portal`);
        cy.get('post-header').as('header');

        cy.wrap(widths).each((width: number) => {
          cy.viewport(width, 600);

          cy.get('@header')
            .shadow()
            .then($shadow => {
              cy.get('@header').then($header => {
                const $burger = $shadow.find('.burger-button');
                const $mainNav = $header.find('post-mainnavigation');

                const burgerVisible = $burger.length > 0 && $burger.is(':visible');
                const mainNavVisible = $mainNav.length > 0 && $mainNav.is(':visible');

                expect(
                  burgerVisible && mainNavVisible,
                  `at ${width}px: burger visible=${burgerVisible}, main nav visible=${mainNavVisible}`,
                ).to.eq(false);
              });
            });
        });
      });
    });
  });
});

describe('header without global slots', () => {
  // Without any global header slot (audience, global-nav-primary, global-nav-secondary, language-menu, post-login),
  // the global header and the logo have the initial height of the appearance, whatever local header variant is used
  const CONFIGS: Record<string, string> = {
    'microsite': 'microsite&args=languageMenu:false',
    'one-pager': 'one-pager&args=languageMenu:false',
    'application': 'application',
    'application-with-side-navigation': 'application-with-side-navigation',
  };
  const APPEARANCES = ['default', 'compact', 'condensed'];

  // Some stories force an appearance, the stylesheet in use is replaced to test every appearance with every story
  function useAppearance(appearance: string) {
    cy.document().then(
      doc =>
        new Cypress.Promise<void>(resolve => {
          const link = Array.from(
            doc.head.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]'),
          ).find(l => /post-(default|compact|condensed)\.css/.test(l.href));
          const href = link!.href.replace(
            /post-(default|compact|condensed)\.css/,
            `post-${appearance}.css`,
          );

          if (link!.href === href && link!.sheet) return resolve();

          link!.addEventListener('load', () => resolve(), { once: true });
          link!.href = href;
        }),
    );
  }

  Object.entries(CONFIGS).forEach(([config, story]) => {
    describe(config.replace('-', ' '), () => {
      APPEARANCES.forEach(appearance => {
        describe(`${appearance} appearance`, () => {
          Object.entries(VIEWPORTS).forEach(([viewportName, viewportPreset]) => {
            it(`should have the initial global header height on ${viewportName}`, () => {
              cy.viewport(viewportPreset);
              cy.visit(`/iframe.html?id=${HEADER_ID}--${story}`);
              cy.get('post-header').as('header').should('have.attr', 'data-hydrated');
              useAppearance(appearance);

              cy.document().then(doc => {
                const view = doc.defaultView as Window;
                const rootStyles = view.getComputedStyle(doc.documentElement);
                const initialHeight = rootStyles.getPropertyValue(
                  '--_post-initial-global-header-height',
                );

                expect(initialHeight, 'initial global header height').to.match(/rem$/);
                cy.get('post-logo')
                  .invoke('outerHeight')
                  .should(
                    'eq',
                    Number.parseFloat(initialHeight) * Number.parseFloat(rootStyles.fontSize),
                  );
              });
            });
          });
        });
      });
    });
  });
});
