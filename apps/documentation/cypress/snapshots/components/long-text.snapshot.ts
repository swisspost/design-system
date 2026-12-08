describe('Long text', () => {
  it('renders long text in form labels, hints, feedback and values', () => {
    cy.visit('/iframe.html?id=snapshots--long-text');
    cy.get('post-date-picker[data-hydrated]', { timeout: 30000 }).should('have.length', 3);

    cy.contains('section > h2', /^Form input$/)
      .parent()
      .find('label')
      .first()
      .invoke('text')
      .then(text => {
        const longText = text.trim();
        expect(longText.length).to.be.greaterThan(80);

        [
          'Form date picker',
          'Form input',
          'Form number input',
          'Form select',
          'Form textarea',
          'Form time picker',
        ].forEach(name => {
          cy.contains('section > h2', name)
            .parent()
            .within(() => {
              cy.contains('h3', 'Floating label').should('exist');
              cy.get('label')
                .should('have.length.at.least', 2)
                .each(label => expect(label.text().trim()).to.equal(longText));
              cy.get('.form-hint')
                .should('have.length.at.least', 2)
                .each(hint => expect(hint.text().trim()).to.equal(longText));
              cy.get('.invalid-feedback')
                .should('have.length.at.least', 2)
                .each(feedback => {
                  expect(feedback.text().trim()).to.equal(longText);
                  cy.wrap(feedback).should('be.visible');
                });
              cy.get('.valid-feedback').should('be.visible').and('contain.text', longText);
            });
        });

        ['Form checkbox', 'Form radio', 'Form selection card', 'Form switch'].forEach(name => {
          cy.contains('section > h2', name)
            .parent()
            .within(() => {
              cy.get('label')
                .should('have.length', 2)
                .each(label => expect(label.text().trim()).to.equal(longText));
              cy.get('.invalid-feedback').should('be.visible').and('contain.text', longText);
              cy.get('.valid-feedback').should('be.visible').and('contain.text', longText);
            });
        });

        cy.contains('section > h2', /^Form search$/)
          .parent()
          .within(() => {
            cy.get('label').each(label => expect(label.text().trim()).to.equal(longText));
            cy.get('input').first().should('have.attr', 'placeholder', text);
            cy.get('input').last().should('have.value', text);
          });
        cy.contains('section > h2', /^Form legend$/)
          .parent()
          .find('legend')
          .should('contain.text', longText);
        cy.contains('section > h2', /^Form input$/)
          .parent()
          .find('input')
          .last()
          .should('have.value', text);
        cy.contains('section > h2', /^Form textarea$/)
          .parent()
          .find('textarea')
          .last()
          .should('have.value', text);
        cy.contains('section > h2', /^Form select$/)
          .parent()
          .find('select')
          .each(select => {
            expect(select.find('option:selected').text().trim()).to.equal(longText);
            expect(select).not.to.have.attr('size');
            expect(select).not.to.have.attr('multiple');
          });
      });
  });

  it('captures component cases', () => {
    cy.visit('/iframe.html?id=snapshots--long-text');
    cy.contains('Interactive list').should('be.visible');
    cy.get('post-collapsible[data-hydrated]', { timeout: 30000 }).should('be.visible');
    cy.get('post-date-picker[data-hydrated]', { timeout: 30000 }).should('be.visible');
    cy.get('post-togglebutton[data-hydrated]', { timeout: 30000 }).should('be.visible');
    cy.contains('section > h2', /^Table$/)
      .parent()
      .find('tbody > tr')
      .children()
      .should('have.length', 4);
    cy.percySnapshot('Long text', { widths: [390, 1440] });
  });

  it('captures the header', () => {
    cy.visit('/iframe.html?id=snapshots--long-text-header');
    cy.get('post-header[data-hydrated]', { timeout: 30000 }).should('be.visible');
    cy.percySnapshot('Long text - header', { widths: [390, 1440] });
  });

  it('captures the header menu', () => {
    cy.viewport(390, 800);
    cy.visit('/iframe.html?id=snapshots--long-text-header');
    cy.get('post-header[data-hydrated]', { timeout: 30000 }).as('header');
    cy.get('@header').shadow().find('.burger-button').click();
    cy.get('@header').should('have.attr', 'data-menu-extended');
    cy.get('@header').shadow().find('.burger-menu').should('be.visible');
    cy.get('@header')
      .find('post-mainnavigation > ul > li > a')
      .first()
      .should('contain.text', 'AnExtremelyLongUnbrokenWord');
    cy.get('@header')
      .find('post-mainnavigation > ul > li > a')
      .first()
      .should($link => {
        const link = $link[0];
        const range = link.ownerDocument.createRange();
        range.selectNodeContents(link);
        expect(range.getClientRects().length).to.be.greaterThan(1);
        expect(link.scrollWidth).to.be.at.most(link.clientWidth);
      });
    cy.get('post-megadropdown-trigger[for="letters"]')
      .shadow()
      .find('button')
      .should($button => {
        const button = $button[0];
        const text = button.querySelector('span > span:not([aria-hidden])');
        if (!text) throw new Error('Megadropdown trigger text not found');
        const range = button.ownerDocument.createRange();
        range.selectNodeContents(text);
        expect(range.getClientRects().length).to.be.greaterThan(1);
        expect(button.scrollWidth).to.be.at.most(button.clientWidth);
        const buttonRect = button.getBoundingClientRect();
        Array.from(range.getClientRects()).forEach(rect => {
          expect(rect.left).to.be.at.least(buttonRect.left);
          expect(rect.right).to.be.at.most(buttonRect.right);
          expect(rect.top).to.be.at.least(buttonRect.top);
          expect(rect.bottom).to.be.at.most(buttonRect.bottom);
        });
      });
    cy.percySnapshot('Long text - header menu', { widths: [390] });
  });

  it('captures the header megadropdown', () => {
    cy.viewport(390, 800);
    cy.visit('/iframe.html?id=snapshots--long-text-header');
    cy.get('post-header[data-hydrated]', { timeout: 30000 }).as('header');
    cy.get('@header').shadow().find('.burger-button').click();
    cy.get('@header').should('have.attr', 'data-menu-extended');
    cy.get('post-megadropdown-trigger[for="letters"][data-hydrated]').click();
    cy.get('post-megadropdown#letters')
      .should('be.visible')
      .within(() => {
        cy.get('.post-megadropdown-overview').should('contain.text', 'AnExtremelyLongUnbrokenWord');
        cy.get('#send-letters').should('contain.text', 'AnExtremelyLongUnbrokenWord');
        cy.get('.post-megadropdown-list a')
          .first()
          .should('contain.text', 'AnExtremelyLongUnbrokenWord');
      });
    cy.percySnapshot('Long text - header megadropdown', { widths: [390] });
  });

  it('captures the dialog', () => {
    cy.visit('/iframe.html?id=snapshots--long-text-dialog');
    cy.get('dialog[open]', { timeout: 30000 }).should('be.visible');
    cy.percySnapshot('Long text - dialog', { widths: [390, 1440] });
  });

  it('captures the popover', () => {
    cy.visit('/iframe.html?id=snapshots--long-text-popover');
    cy.get('post-popover-trigger[data-hydrated] button', { timeout: 30000 }).click();
    cy.get('post-popover p').should('be.visible');
    cy.percySnapshot('Long text - popover', { widths: [390, 1440] });
  });

  it('captures the tooltip', () => {
    cy.visit('/iframe.html?id=snapshots--long-text-tooltip');
    cy.get('post-tooltip-trigger[data-hydrated] button', { timeout: 30000 }).focus();
    cy.get('post-tooltip').should('have.attr', 'open');
    cy.percySnapshot('Long text - tooltip', { widths: [390, 1440] });
  });
});
